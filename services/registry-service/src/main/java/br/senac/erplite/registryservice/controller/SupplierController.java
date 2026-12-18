package br.senac.erplite.registryservice.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import br.senac.erplite.registryservice.dto.ItemsResponse;
import br.senac.erplite.registryservice.model.Supplier;
import br.senac.erplite.registryservice.service.SupplierService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;

@RestController
@RequestMapping("/suppliers")
public class SupplierController {
	private final SupplierService supplierService;

	public SupplierController(SupplierService supplierService) {
		this.supplierService = supplierService;
	}

	@Operation(summary = "Lista os fornecedores")
	@ApiResponse(responseCode = "200", description = "Fornecedores")
	@GetMapping
	public ItemsResponse<Supplier> findAll() {
		return new ItemsResponse<>(supplierService.findAll());
	}
}
