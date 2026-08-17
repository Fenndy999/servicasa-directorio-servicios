import time
from selenium.webdriver.common.by import By
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from selenium.webdriver.support.ui import Select


def test_crear_solicitud(driver):
    espera = WebDriverWait(driver, 10)

    cliente = f"Cliente Test {int(time.time() * 1000)}"

    driver.find_element(
        By.ID,
        "menuSolicitudes"
    ).click()

    driver.find_element(
        By.ID,
        "btnNuevaSolicitud"
    ).click()

    driver.find_element(
        By.ID,
        "solicitudNombre"
    ).send_keys(cliente)

    driver.find_element(
        By.ID,
        "solicitudTelefono"
    ).send_keys("8095554444")

    Select(
        driver.find_element(
            By.ID,
            "solicitudServicio"
        )
    ).select_by_visible_text("Plomería")

    driver.find_element(
        By.ID,
        "solicitudZona"
    ).send_keys("Santo Domingo Este")

    driver.find_element(
        By.ID,
        "solicitudDescripcion"
    ).send_keys(
        "Solicitud creada mediante Selenium"
    )

    driver.find_element(
        By.ID,
        "guardarSolicitud"
    ).click()

    espera.until(
        EC.text_to_be_present_in_element(
            (By.ID, "listaSolicitudes"),
            cliente
        )
    )

    contenido = driver.find_element(
        By.ID,
        "listaSolicitudes"
    ).text

    assert cliente in contenido
    assert "Pendiente" in contenido


def test_cambiar_estado_solicitud(driver):
    espera = WebDriverWait(driver, 10)

    cliente = f"Cliente Estado {int(time.time() * 1000)}"

    driver.find_element(
        By.ID,
        "menuSolicitudes"
    ).click()

    driver.find_element(
        By.ID,
        "btnNuevaSolicitud"
    ).click()

    driver.find_element(
        By.ID,
        "solicitudNombre"
    ).send_keys(cliente)

    driver.find_element(
        By.ID,
        "solicitudTelefono"
    ).send_keys("8095553333")

    Select(
        driver.find_element(
            By.ID,
            "solicitudServicio"
        )
    ).select_by_visible_text("Electricidad")

    driver.find_element(
        By.ID,
        "solicitudZona"
    ).send_keys("Distrito Nacional")

    driver.find_element(
        By.ID,
        "solicitudDescripcion"
    ).send_keys(
        "Prueba automática de cambio de estado"
    )

    driver.find_element(
        By.ID,
        "guardarSolicitud"
    ).click()

    espera.until(
        EC.text_to_be_present_in_element(
            (By.ID, "listaSolicitudes"),
            cliente
        )
    )

    tarjeta = driver.find_element(
        By.XPATH,
        f"//div[contains(@class,'tarjeta-solicitud')][contains(.,'{cliente}')]"
    )

    tarjeta.find_element(
        By.CLASS_NAME,
        "btn-atender"
    ).click()

    espera.until(
        lambda navegador:
        "Atendida" in navegador.find_element(
            By.XPATH,
            f"//div[contains(@class,'tarjeta-solicitud')][contains(.,'{cliente}')]"
        ).text
    )

    tarjeta_actualizada = driver.find_element(
        By.XPATH,
        f"//div[contains(@class,'tarjeta-solicitud')][contains(.,'{cliente}')]"
    )

    assert "Atendida" in tarjeta_actualizada.text