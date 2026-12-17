import Animal from "../models/Pet.js";
import type { IAnimalRepository, AnimalDTO, FiltroAnimalDTO } from "./IAnimalRepository.js";

export class MongoAnimalRepository implements IAnimalRepository {
    remover(id: string): Promise<boolean> {
        throw new Error("Method not implemented.");
    }

    async listar() {
        return await Animal.find({});
    }

    async buscarPorId(id: string) {
        return await Animal.findById(id);
    }

    async buscarPorFiltro(filtro: FiltroAnimalDTO) {
        const filtros: Record<string, any> = {};

        if(filtros.tipoAnimal) filtros.tipoAnimal = filtros.tipoAnimal;
        if(filtros.raca) filtros.raca = filtros.raca;
        if(filtros.idade){
            filtros.idade = {$regex: filtros.idade, $options:"i"};
        }
        return await Animal.find(filtros);
    }

    async cadastrar(dados: AnimalDTO) {
        return await Animal.create({
                    nome: dados.nome,
                    tipoAnimal: dados.tipoAnimal,
                    especie: dados.especie,
                    raca: dados.raca,
                    genero: dados.genero,
                    idade: Number(dados.idade),
                    ...(dados.cover !== undefined ? { cover: dados.cover } : {}),
                });
    }
// Certifique-se de que NÃO há nenhuma linha "atualizar(...);" antes desta:
async atualizar(id: string, dados: AnimalDTO): Promise<AnimalDTO[]> {
    const atualizado = await Animal.findByIdAndUpdate(
        id,
        { $set: dados },
        { new: true }
    ).lean();

    if (!atualizado) {
        return [];
    }

    return [{
        id: atualizado._id.toString(),
        nome: atualizado.nome,
        tipoAnimal: atualizado.tipoAnimal,
        especie: atualizado.especie,
        raca: atualizado.raca,
        genero: atualizado.genero,
        idade: atualizado.idade,
        cover: atualizado.cover
    }];
}


    async atualizarParcial(id: string, dados: Partial<AnimalDTO>) {
        return await Animal.findByIdAndUpdate(
            id,
            {$set: dados},
            {new: true}
        );
    }

    async deletar(id: string) {
        const animalRemovido = await Animal.findByIdAndDelete(id);
        return Boolean(animalRemovido);
    }
}