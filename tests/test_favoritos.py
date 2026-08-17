from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from tests.helpers import registrar_profesional, nombre_unico, buscar_fila


def test_agregar_a_mis_contactos(driver):
    espera = WebDriverWait(driver, 10)

    nombre = nombre_unico(
        "Profesional Favorito"
    )

    registrar_profesional(
        driver,
        nombre
    )

    fila = buscar_fila(
        driver,
        nombre
    )

    fila.find_element(
        By.CLASS_NAME,
        "btn-favorito"
    ).click()

    driver.find_element(
        By.ID,
        "menuContactos"
    ).click()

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