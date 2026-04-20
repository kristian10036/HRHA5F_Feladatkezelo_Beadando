import pytest
from httpx import AsyncClient


@pytest.mark.asyncio
async def test_register_success(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        response = await client.post(
            "/azonositas/regisztracio",
            json={
                "name": "Alice",
                "email": "alice@example.com",
                "password": "secret123",
            },
        )

    assert response.status_code == 201, response.text
    data = response.json()
    assert "token" in data
    assert data["user"]["email"] == "alice@example.com"


@pytest.mark.asyncio
async def test_register_duplicate_email(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        first_response = await client.post(
            "/azonositas/regisztracio",
            json={
                "name": "Alice",
                "email": "alice@example.com",
                "password": "secret123",
            },
        )
        assert first_response.status_code == 201, first_response.text

        response = await client.post(
            "/azonositas/regisztracio",
            json={
                "name": "Alice2",
                "email": "alice@example.com",
                "password": "other",
            },
        )

    assert response.status_code == 409, response.text


@pytest.mark.asyncio
async def test_login_success(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        reg_response = await client.post(
            "/azonositas/regisztracio",
            json={
                "name": "Bob",
                "email": "bob@example.com",
                "password": "pass1234",
            },
        )
        assert reg_response.status_code == 201, reg_response.text

        response = await client.post(
            "/azonositas/bejelentkezes",
            json={
                "email": "bob@example.com",
                "password": "pass1234",
            },
        )

    assert response.status_code == 200, response.text
    data = response.json()
    assert "token" in data


@pytest.mark.asyncio
async def test_login_wrong_password(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        reg_response = await client.post(
            "/azonositas/regisztracio",
            json={
                "name": "Bob",
                "email": "bob2@example.com",
                "password": "pass1234",
            },
        )
        assert reg_response.status_code == 201, reg_response.text

        response = await client.post(
            "/azonositas/bejelentkezes",
            json={
                "email": "bob2@example.com",
                "password": "wrongpass",
            },
        )

    assert response.status_code == 401, response.text


@pytest.mark.asyncio
async def test_get_me(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        reg = await client.post(
            "/azonositas/regisztracio",
            json={
                "name": "Carol",
                "email": "carol@example.com",
                "password": "mypass",
            },
        )

        assert reg.status_code == 201, reg.text
        token = reg.json()["token"]

        response = await client.get(
            "/azonositas/profil",
            headers={"Authorization": f"Bearer {token}"},
        )

    assert response.status_code == 200, response.text
    assert response.json()["email"] == "carol@example.com"