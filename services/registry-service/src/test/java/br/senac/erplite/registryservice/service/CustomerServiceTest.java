package br.senac.erplite.registryservice.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

import java.util.List;

import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import br.senac.erplite.registryservice.model.Customer;
import br.senac.erplite.registryservice.repository.CustomerRepository;

@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {
	@Mock
	private CustomerRepository customerRepository;

	@InjectMocks
	private CustomerService customerService;

	@Test
	void shouldReturnAllCustomers() {
		when(customerRepository.findAll()).thenReturn(List.of(
				new Customer(
						"cus_maria",
						"Maria Souza",
						"maria@comercio.local",
						null,
						null,
						"active")));

		List<Customer> result = customerService.findAll();

		assertEquals(1, result.size());
		assertEquals("Maria Souza", result.getFirst().name());
	}
}
