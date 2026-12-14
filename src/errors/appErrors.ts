//Classe representar erros operacionais/HTTPS
export class AppErrors extends Error{
    public readonly statusCode: number;
    public readonly isOperation: boolean;

    constructor(mensagem: string, statusCode = 400){
        super(mensagem);
        this.statusCode = statuscode;
        this.isOperation = true;

        this.name = "AppErrors";
        Error.captureStackTrace(this, this.constructor);

        }
}