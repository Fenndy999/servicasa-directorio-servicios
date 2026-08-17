import pytest
from selenium import webdriver


@pytest.fixture
def driver():
    navegador = webdriver.Chrome()
    navegador.maximize_window()
    navegador.get("http://localhost:3000")

    yield navegador

    navegador.quit()