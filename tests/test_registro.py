from selenium.webdriver.common.by import By
from tests.helpers import registrar_profesional, nombre_unico


def test_registrar_profesional(driver):
    nombre = nombre_unico("Profesional Registro")

    registrar_profesional(
        driver,
        nombre
    )

    contenido = driver.find_element(
        By.ID,
        "listaServicios"
    ).text

    assert nombre in contenido