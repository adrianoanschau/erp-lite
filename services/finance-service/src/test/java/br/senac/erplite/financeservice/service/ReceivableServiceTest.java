
package br.senac.erplite.financeservice.service;

import br.senac.erplite.financeservice.exception.PaymentFailedException;
import br.senac.erplite.financeservice.exception.ReceivableNotFoundException;
import br.senac.erplite.financeservice.model.Receivable;
import br.senac.erplite.financeservice.model.ReceivableStatus;
import br.senac.erplite.financeservice.repository.ReceivableRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ReceivableServiceTest {

    private ReceivableService receivableService;
    private ReceivableRepository receivableRepository;
    private Receivable receivable;

    @BeforeEach
    void setUp() {
        receivableRepository = mock(ReceivableRepository.class);

        receivable = new Receivable(
                "rcv_1041",
                "1041",
                BigDecimal.valueOf(36),
                LocalDate.parse("2027-01-20"),
                ReceivableStatus.OPEN
        );

        when(receivableRepository.findAll()).thenReturn(List.of(receivable));
        when(receivableRepository.findById("rcv_1041"))
                .thenReturn(Optional.of(receivable));
        when(receivableRepository.save(any(Receivable.class)))
                .thenAnswer(invocation -> invocation.getArgument(0));

        receivableService = new ReceivableService(receivableRepository);
    }

    @Test
    void shouldFindAllReceivables() {
        List<Receivable> receivables = receivableService.findAll();

        assertFalse(receivables.isEmpty());
    }

    @Test
    void shouldMarkReceivableAsPaid() {
        Receivable result = receivableService.pay("rcv_1041");

        assertEquals(ReceivableStatus.PAID, result.getStatus());
        verify(receivableRepository).save(receivable);
    }

    @Test
    void shouldThrowExceptionWhenReceivableDoesNotExist() {
        when(receivableRepository.findById("rcv_999"))
                .thenReturn(Optional.empty());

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

        assertEquals(ReceivableStatus.OPEN, receivable.getStatus());
        verify(receivableRepository, never()).save(any(Receivable.class));
    }
}
