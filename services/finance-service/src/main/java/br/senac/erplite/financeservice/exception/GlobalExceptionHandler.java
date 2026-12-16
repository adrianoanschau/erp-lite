
package br.senac.erplite.financeservice.exception;

import br.senac.erplite.financeservice.dto.response.ApiErrorResponse;
import br.senac.erplite.financeservice.dto.response.ErrorResponse;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.web.servlet.resource.NoResourceFoundException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(PaymentFailedException.class)
    public ResponseEntity<ApiErrorResponse> handlePaymentFailed(
            PaymentFailedException exception
    ) {
        ErrorResponse error = new ErrorResponse(
                "payment_failed",
                exception.getMessage(),
                null
        );

        return ResponseEntity
                .status(HttpStatus.UNPROCESSABLE_ENTITY)
                .body(new ApiErrorResponse(error));
    }

    @ExceptionHandler(ReceivableNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleReceivableNotFound(
            ReceivableNotFoundException exception
    ) {
        return buildError(
                HttpStatus.NOT_FOUND,
                "not_found",
                exception.getMessage()
        );
    }

    @ExceptionHandler(NoResourceFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleNoResourceFound(
            NoResourceFoundException exception
    ) {
        return buildError(
                HttpStatus.NOT_FOUND,
                "not_found",
                "The requested route was not found."
        );
    }

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<ApiErrorResponse> handleInvalidJson(
            HttpMessageNotReadableException exception
    ) {
        return buildError(
                HttpStatus.BAD_REQUEST,
                "invalid_json",
                "The request body contains invalid JSON."
        );
    }

    private ResponseEntity<ApiErrorResponse> buildError(
            HttpStatus status,
            String code,
            String message
    ) {
        ErrorResponse error = new ErrorResponse(code, message, null);

        return ResponseEntity
                .status(status)
                .body(new ApiErrorResponse(error));
    }
}
