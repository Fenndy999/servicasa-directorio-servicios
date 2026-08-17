from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from tests.helpers import registrar_profesional, nombre_unico


def test_buscar_profesional(driver):
    espera = WebDriverWait(driver, 10)

    nombre = nombre_unico("Profesional Busqueda")

    registrar_profesional(
        driver,
        nombre
    )

    buscador = driver.find_element(
        By.ID,
        "buscar"
    )

    buscador.clear()
    buscador.send_keys(nombre)

    espera.until(
        EC.text_to_be_present_in_element(
            (By.ID, "listaServicios"),
            nombre
        )
    )

    contenido = driver.find_element(
        By.ID,
        "listaServicios"
    ).text

    assert nombre in contenido