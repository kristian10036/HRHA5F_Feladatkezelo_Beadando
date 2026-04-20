import pytest
from httpx import AsyncClient


async def create_user_and_token(client: AsyncClient, email: str = "user@test.com") -> str:
    res = await client.post(
        "/azonositas/regisztracio",
        json={
            "name": "Test",
            "email": email,
            "password": "testpass",
        },
    )

    assert res.status_code in (200, 201), f"Regisztráció hiba: {res.status_code}, {res.text}"

    data = res.json()
    assert "token" in data, f"Nincs token a válaszban: {data}"

    return data["token"]


@pytest.mark.asyncio
async def test_create_task(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        token = await create_user_and_token(client)

        response = await client.post(
            "/feladatok",
            json={
                "title": "Első feladatom",
                "priority": "magas",
            },
            headers={"Authorization": f"Bearer {token}"},
        )

    assert response.status_code == 201, response.text
    data = response.json()
    assert data["title"] == "Első feladatom"
    assert data["priority"] == "magas"
    assert data["status"] == "teendo"


@pytest.mark.asyncio
async def test_list_tasks(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        token = await create_user_and_token(client, "list@test.com")

        res1 = await client.post(
            "/feladatok",
            json={"title": "Feladat A"},
            headers={"Authorization": f"Bearer {token}"},
        )
        assert res1.status_code == 201, res1.text

        res2 = await client.post(
            "/feladatok",
            json={"title": "Feladat B"},
            headers={"Authorization": f"Bearer {token}"},
        )
        assert res2.status_code == 201, res2.text

        response = await client.get(
            "/feladatok",
            headers={"Authorization": f"Bearer {token}"},
        )

    assert response.status_code == 200, response.text
    data = response.json()
    assert isinstance(data, list)
    assert len(data) == 2


@pytest.mark.asyncio
async def test_update_task_status(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        token = await create_user_and_token(client, "status@test.com")

        create_res = await client.post(
            "/feladatok",
            json={"title": "Állapot feladat"},
            headers={"Authorization": f"Bearer {token}"},
        )
        assert create_res.status_code == 201, create_res.text

        task_id = create_res.json()["id"]

        response = await client.patch(
            f"/feladatok/{task_id}/allapot",
            json={"status": "kesz"},
            headers={"Authorization": f"Bearer {token}"},
        )

    assert response.status_code == 200, response.text
    assert response.json()["status"] == "kesz"


@pytest.mark.asyncio
async def test_delete_task(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        token = await create_user_and_token(client, "del@test.com")

        create_res = await client.post(
            "/feladatok",
            json={"title": "Törölj engem"},
            headers={"Authorization": f"Bearer {token}"},
        )
        assert create_res.status_code == 201, create_res.text

        task_id = create_res.json()["id"]

        del_res = await client.delete(
            f"/feladatok/{task_id}",
            headers={"Authorization": f"Bearer {token}"},
        )
        assert del_res.status_code == 204, del_res.text

        get_res = await client.get(
            f"/feladatok/{task_id}",
            headers={"Authorization": f"Bearer {token}"},
        )

    assert get_res.status_code == 404, get_res.text


@pytest.mark.asyncio
async def test_task_isolation_between_users(transport):
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        token1 = await create_user_and_token(client, "u1@test.com")
        token2 = await create_user_and_token(client, "u2@test.com")

        create_res = await client.post(
            "/feladatok",
            json={"title": "Felhasználó1 titkos feladata"},
            headers={"Authorization": f"Bearer {token1}"},
        )
        assert create_res.status_code == 201, create_res.text

        task_id = create_res.json()["id"]

        get_res = await client.get(
            f"/feladatok/{task_id}",
            headers={"Authorization": f"Bearer {token2}"},
        )

    assert get_res.status_code == 404, get_res.text