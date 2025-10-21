import pytest
from app import app

@pytest.fixture
def client():
    app.config.update({
        "TESTING": True,
    })
    with app.test_client() as client:
        yield client

def test_root_returns_hello_world(client):
    response = client.get("/")
    assert response.status_code == 200
    assert response.data.decode() == "Hello, World!"
