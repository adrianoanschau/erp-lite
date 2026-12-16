
package br.senac.erplite.financeservice.controller;

import br.senac.erplite.financeservice.dto.response.ReceivableListResponse;
import br.senac.erplite.financeservice.model.Receivable;
import br.senac.erplite.financeservice.service.ReceivableService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/receivables")
public class ReceivableController {

    private final ReceivableService receivableService;

    public ReceivableController(ReceivableService receivableService) {
        this.receivableService = receivableService;
    }

    @Operation(
            summary = "List all receivables",
            description = "Returns all receivables available in the system."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Receivables retrieved successfully")
    })
    @GetMapping
    public ResponseEntity<ReceivableListResponse> findAll() {
        return ResponseEntity.ok(
                new ReceivableListResponse(receivableService.findAll())
        );
    }

    @Operation(
            summary = "Pay a receivable",
            description = "Attempts to pay the receivable identified by its ID."
    )
    @ApiResponses({
            @ApiResponse(responseCode = "200", description = "Receivable paid successfully"),
            @ApiResponse(responseCode = "404", description = "Receivable not found"),
            @ApiResponse(responseCode = "422", description = "Payment failed")
    })
    @PostMapping("/{id}/pay")
    public ResponseEntity<Receivable> pay(@PathVariable String id) {
        return ResponseEntity.ok(receivableService.pay(id));
    }
}
