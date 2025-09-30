import { Component, OnInit } from '@angular/core';
import { Route } from '@angular/router';
import { MessageService } from 'primeng/api';

@Component({
  selector: 'app-cliente-cadastrar',
  imports: [],
  templateUrl: './cliente-cadastrar.html',
  styleUrl: './cliente-cadastrar.scss'
})

export class ClienteCadastrar implements OnInit{

  formularioCliente!: FormGroup;

  constructor(private readonly formBuilder: FormBuilder) {
    private readonly clienteService: ClienteService,
    private readonly messageService: MessageService,
    private readonly route: Route,
  }

  ngOnInit(): void {
    this.configurarFormulario();
  }

  configurarFormulario() {
    this.formularioCliente = this.formBuilder.group({
      id: [],
      nome: [null, Validators.compose([Validators.required, Validators.maxLength(60), Validators.minLength(2)])],
      cpf: [null, Validators.required],
    });
  }

  salvarCliente() {
    if(this.formularioCliente.invalid){
      console.log("Formulário -")
    }

    this.clienteService.salvarCliente(this.formularioCliente.value)
    .subscribe({
      next: (_) => {
        this.messageService.add({ severity:"sucess", summary:"Sucesso", detail:"Cliente salvo com sucesso." });
        this.route.route(['cadastros/clientes']);
      },
      error: (error) => {

      }
    });
  }
}
