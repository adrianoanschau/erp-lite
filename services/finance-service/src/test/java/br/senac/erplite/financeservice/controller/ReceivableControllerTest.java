
package br.senac.erplite.financeservice.controller;

import br.senac.erplite.financeservice.exception.GlobalExceptionHandler;
import br.senac.erplite.financeservice.exception.PaymentFailedException;
import br.senac.erplite.financeservice.exception.ReceivableNotFoundException;
import br.senac.erplite.financeservice.model.Receivable;
import br.senac.erplite.financeservice.model.ReceivableStatus;
import br.senac.erplite.financeservice.service.ReceivableService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.setup.MockMvcBuilders;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

class ReceivableControllerTest {

    private MockMvc mockMvc;
    private ReceivableService receivableService;

    @BeforeEach
    void setUp() {
        receivableService = mock(ReceivableService.class);

        ReceivableController controller =
                new ReceivableController(receivableService);

        mockMvc = MockMvcBuilders
                .standaloneSetup(controller)
                .setControllerAdvice(new GlobalExceptionHandler())
                .build();
    }

    @Test
    void shouldReturnAllReceivables() throws Exception {
        Receivable receivable = new Receivable(
                "rcv_1041",
                "1041",
                new BigDecimal("36.00"),
                LocalDate.of(2027, 1, 20),
                ReceivableStatus.OPEN,
                false
        );

        when(receivableService.findAll()).thenReturn(List.of(receivable));

        mockMvc.perform(get("/receivables"))
                .andExpect(status().isOk())
                .andExpect(content().contentTypeCompatibleWith(MediaType.APPLICATION_JSON))
                .andExpect(jsonPath("$.items[0].id").value("rcv_1041"))
                .andExpect(jsonPath("$.items[0].status").value("open"))
                .andExpect(jsonPath("$.items[0].simulatePaymentFailure").doesNotExist());
    }

    @Test
    void shouldPayReceivable() throws Exception {
        Receivable receivable = new Receivable(
                "rcv_1041",
                "1041",
                new BigDecimal("36.00"),
                LocalDate.of(2027, 1, 20),
                ReceivableStatus.PAID,
                false
        );

        when(receivableService.pay("rcv_1041")).thenReturn(receivable);

        mockMvc.perform(post("/receivables/rcv_1041/pay"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("rcv_1041"))
                .andExpect(jsonPath("$.status").value("paid"))
                .andExpect(jsonPath("$.simulatePaymentFailure").doesNotExist());
    }

    @Test
    void shouldReturnNotFoundWhenReceivableDoesNotExist() throws Exception {
        when(receivableService.pay("rcv_999"))
                .thenThrow(new ReceivableNotFoundException("rcv_999"));

        mockMvc.perform(post("/receivables/rcv_999/pay"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error.code").value("not_found"));
    }

    @Test
    void shouldReturnUnprocessableEntityWhenPaymentFails() throws Exception {
        when(receivableService.pay("rcv_falha"))
            .thenThrow(new PaymentFailedException("rcv_falha"));

        mockMvc.perform(post("/receivables/rcv_falha/pay"))
                .andExpect(status().isUnprocessableEntity())
                .andExpect(jsonPath("$.error.code").value("payment_failed"));
    }
}
