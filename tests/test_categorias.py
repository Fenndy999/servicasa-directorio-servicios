from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from tests.helpers import registrar_profesional, nombre_unico


def test_filtrar_categoria_plomeria(driver):
    espera = WebDriverWait(driver, 10)

    nombre = nombre_unico(
        "Plomero Categoria"
    )

    registrar_profesional(
        driver,
        nombre
    )

    boton = driver.find_element(
        By.CSS_SELECTOR,
        ".categoria[data-categoria='Plomería']"
    )

    boton.click()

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