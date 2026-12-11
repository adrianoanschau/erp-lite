package br.senac.erplite.financeservice.exception;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import br.senac.erplite.financeservice.dto.response.ApiErrorResponse;
import br.senac.erplite.financeservice.dto.response.ErrorResponse;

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
    ErrorResponse error = new ErrorResponse(
            "not_found",
            exception.getMessage(),
            null
    );

    return ResponseEntity
            .status(HttpStatus.NOT_FOUND)
            .body(new ApiErrorResponse(error));
}
}
