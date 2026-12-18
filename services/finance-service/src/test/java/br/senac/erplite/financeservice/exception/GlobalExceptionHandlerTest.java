
package br.senac.erplite.financeservice.exception;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.mock;

class GlobalExceptionHandlerTest {

    private final GlobalExceptionHandler handler =
            new GlobalExceptionHandler();

    @Test
    void shouldReturnNotFoundWhenRouteDoesNotExist() {
        NoResourceFoundException exception =
                mock(NoResourceFoundException.class);

        var response = handler.handleNoResourceFound(exception);

        assertEquals(HttpStatus.NOT_FOUND, response.getStatusCode());
        assertEquals("not_found", response.getBody().error().code());
    }

    @Test
    void shouldReturnBadRequestWhenJsonIsInvalid() {
        HttpMessageNotReadableException exception =
                mock(HttpMessageNotReadableException.class);

        var response = handler.handleInvalidJson(exception);

        assertEquals(HttpStatus.BAD_REQUEST, response.getStatusCode());
        assertEquals("invalid_json", response.getBody().error().code());
    }
}
