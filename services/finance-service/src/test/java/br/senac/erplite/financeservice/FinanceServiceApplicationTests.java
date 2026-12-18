package br.senac.erplite.financeservice;

import br.senac.erplite.financeservice.exception.PaymentFailedException;
import br.senac.erplite.financeservice.exception.ReceivableNotFoundException;
import br.senac.erplite.financeservice.model.Receivable;
import br.senac.erplite.financeservice.model.ReceivableStatus;
import br.senac.erplite.financeservice.service.ReceivableService;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

@SpringBootTest
class FinanceServiceApplicationTests {

	@Autowired
	private ReceivableService receivableService;

	@Test
	void contextLoads() {
	}

	@Test
	void shouldLoadFixtureAndApplyPaymentBehavior() {
		Receivable paidReceivable = receivableService.pay("rcv_1041");

		assertEquals(ReceivableStatus.PAID, paidReceivable.getStatus());
		assertThrows(
				PaymentFailedException.class,
				() -> receivableService.pay("rcv_falha")
		);
		assertThrows(
				ReceivableNotFoundException.class,
				() -> receivableService.pay("rcv_999")
		);
	}
}
