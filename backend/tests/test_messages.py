import os

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, make_url
from sqlalchemy.orm import Session

from src.app.database.session import engine as app_engine, get_db
from src.app.main import app


@pytest.fixture
def client():
    url = os.environ.get("TEST_DATABASE_URL")
    if not url:
        pytest.fail("TEST_DATABASE_URL must point to a PostgreSQL test database")
    if make_url(url) != app_engine.url:
        pytest.fail("DATABASE_URL and TEST_DATABASE_URL must point to the same test database")
    engine = create_engine(url)
    with engine.connect() as connection:
        transaction = connection.begin()
        with Session(bind=connection, join_transaction_mode="create_savepoint") as session:
            app.dependency_overrides[get_db] = lambda: session
            try:
                with TestClient(app) as test_client:
                    yield test_client
            finally:
                app.dependency_overrides.clear()
        transaction.rollback()
    engine.dispose()


def test_create_and_list_latest_message(client):
    response = client.post("/api/messages/", json={"content": "Hello World"})
    assert response.status_code == 200
    created = response.json()
    assert created["content"] == "Hello World"

    latest = client.get("/api/messages/latest/?limit=1")
    assert latest.status_code == 200
    assert latest.json()[0]["id"] == created["id"]
    assert client.get("/api/messages/").json()[0]["id"] == created["id"]
    assert client.get(f"/api/messages/{created['id']}").json() == created


def test_missing_message_returns_404(client):
    response = client.get("/api/messages/00000000-0000-0000-0000-000000000000")
    assert response.status_code == 404


def test_graphql_is_not_exposed(client):
    assert client.get("/graphql").status_code == 404
