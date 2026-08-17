from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from tests.helpers import registrar_profesional, nombre_unico, buscar_fila


def test_eliminar_profesional(driver):
    espera = WebDriverWait(driver, 10)

    nombre = nombre_unico(
        "Profesional Eliminar"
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
        "btn-eliminar"
    ).click()

    espera.until(
        lambda navegador:
        navegador.switch_to.alert
    ).accept()

    espera.until(
        lambda navegador:
        nombre not in navegador.find_element(
            By.ID,
            "listaServicios"
        ).text
    )

    contenido = driver.find_element(
        By.ID,
        "listaServicios"
    ).text

    assert nombre not in contenido