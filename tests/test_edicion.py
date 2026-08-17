from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from tests.helpers import registrar_profesional, nombre_unico, buscar_fila


def test_editar_profesional(driver):
    espera = WebDriverWait(driver, 10)

    nombre_original = nombre_unico(
        "Profesional Edicion"
    )

    registrar_profesional(
        driver,
        nombre_original
    )

    fila = buscar_fila(
        driver,
        nombre_original
    )

    fila.find_element(
        By.CLASS_NAME,
        "btn-editar"
    ).click()

    campo_nombre = espera.until(
        EC.visibility_of_element_located(
            (By.ID, "nombre")
        )
    )

    nombre_nuevo = nombre_unico(
        "Profesional Editado"
    )

    campo_nombre.clear()
    campo_nombre.send_keys(nombre_nuevo)

    driver.find_element(
        By.ID,
        "btnGuardar"
    ).click()

    espera.until(
        EC.text_to_be_present_in_element(
            (By.ID, "listaServicios"),
            nombre_nuevo
        )
    )

    contenido = driver.find_element(
        By.ID,
        "listaServicios"
    ).text

    assert nombre_nuevo in contenido