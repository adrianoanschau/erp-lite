package br.senac.erplite.financeservice.service;

import br.senac.erplite.financeservice.exception.PaymentFailedException;
import br.senac.erplite.financeservice.exception.ReceivableNotFoundException;
import br.senac.erplite.financeservice.model.Receivable;
import br.senac.erplite.financeservice.model.ReceivableStatus;
import br.senac.erplite.financeservice.repository.InMemoryReceivableRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class ReceivableServiceTest {

    private ReceivableService receivableService;

    @BeforeEach
    void setUp() {
        receivableService = new ReceivableService(
                new InMemoryReceivableRepository()
        );
    }

    @Test
    void shouldFindAllReceivables() {
        List<Receivable> receivables = receivableService.findAll();

        assertFalse(receivables.isEmpty());
    }

    @Test
    void shouldMarkReceivableAsPaid() {
        Receivable receivable = receivableService.pay("rcv_1041");

        assertEquals(ReceivableStatus.PAID, receivable.getStatus());
    }

    @Test
    void shouldThrowExceptionWhenReceivableDoesNotExist() {
        assertThrows(
                ReceivableNotFoundException.class,
                () -> receivableService.pay("rcv_999")
        );
    }
    @Test
void shouldKeepReceivableOpenWhenPaymentFails() {
    assertThrows(
            PaymentFailedException.class,
            () -> receivableService.pay("rcv_falha")
    );

    Receivable receivable = receivableService.findAll()
            .stream()
            .filter(item -> item.getId().equals("rcv_falha"))
            .findFirst()
            .orElseThrow();

    assertEquals(ReceivableStatus.OPEN, receivable.getStatus());
}
}
