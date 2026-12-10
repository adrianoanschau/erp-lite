package br.senac.erplite.registry_service.controller;

import br.senac.erplite.registry_service.model.Customer;
import br.senac.erplite.registry_service.service.CustomerService;
import io.swagger.v3.oas.annotations.Operation;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import br.senac.erplite.registry_service.dto.ItemsResponse;

import java.util.List;

@RestController/* Essa classe controla uma API REST */
@RequestMapping("/customers") /*Defini o caminho principal da rota */
public class CustomerController {

    private final CustomerService customerService;

    public CustomerController(CustomerService customerService) {
        this.customerService = customerService;
    }

    @GetMapping
    @Operation(summary = "List all customers")
    public ItemsResponse<Customer> findAll() {
      return new ItemsResponse<>(customerService.findAll());
    }
}