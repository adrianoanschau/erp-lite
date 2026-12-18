package br.senac.erplite.registryservice.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.senac.erplite.registryservice.dto.ItemsResponse;
import br.senac.erplite.registryservice.model.Customer;
import br.senac.erplite.registryservice.service.CustomerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

@RestController
@RequestMapping("/customers")
public class CustomerController {
	private final CustomerService customerService;

	public CustomerController(CustomerService customerService) {
		this.customerService = customerService;
	}

	@Operation(summary = "Lista os clientes")
	@ApiResponse(responseCode = "200", description = "Clientes")
	@GetMapping
	public ItemsResponse<Customer> findAll() {
		return new ItemsResponse<>(customerService.findAll());
	}
}
