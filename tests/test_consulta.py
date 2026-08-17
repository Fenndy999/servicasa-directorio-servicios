from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from tests.helpers import registrar_profesional, nombre_unico


def test_consultar_profesionales(driver):
    espera = WebDriverWait(driver, 10)

    nombre = nombre_unico(
        "Profesional Consulta"
    )

    registrar_profesional(
        driver,
        nombre
    )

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