
package br.senac.erplite.registry_service.service;

import br.senac.erplite.registry_service.model.Customer;
import br.senac.erplite.registry_service.repository.CustomerRepository;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.mockito.Mockito.when;

@ExtendWith(MockitoExtension.class)
class CustomerServiceTest {

    @Mock
    private CustomerRepository customerRepository;

    @InjectMocks
    private CustomerService customerService;

    @Test
    void shouldReturnAllCustomers() {
        List<Customer> customers = List.of(
            new Customer(
                "cus_maria",
                "Maria Souza",
                "maria@comercio.local",
                null,
                null,
                "active"
            )
        );

        when(customerRepository.findAll()).thenReturn(customers);

        List<Customer> result = customerService.findAll();

        assertEquals(1, result.size());
        assertEquals("Maria Souza", result.get(0).name());
    }
}
