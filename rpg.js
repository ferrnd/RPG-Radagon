//Definições básicas.
let nome = "Radagon";
let tipoHeroi = "Guerreiro";
let nivel = 1;
let pontosDeVida = 100;
let moedas = 0; //Runas.
let exeperiencia = 0;

console.log(`Nome: ${nome}`);
console.log(`Classe Atual: ${tipoHeroi}`);
console.log(" ")

//Status.
console.log(`O começo da sua história, ${nome}. você vem ao mundo como um maculado.`);
console.log("----------------------------------------------------------------------");
console.log("Seu Status Iniciais:");
console.log(`Nível: ${nivel}.`);
console.log(`Pontos de vida: ${pontosDeVida}`);
console.log(`Runas: ${moedas}`); //Runas é uma recompensa que você acumula matando inimigos. Servem para comprar itens e trasformar runas em força.
console.log(`Experiência: ${exeperiencia}`);
console.log("----------------------------------------------------------------------");
console.log("Seu objetivo é se tornar lorde das Terras Intermédias e vencer a Vontade Maior. Use da terra sua escada para se tornar o maculado mais forte.");

//Definições que nunca vão mudar.
const DANOBASE = 10; // (Punhos)
const DEFESABASE = 40;

//Jornada.
console.log("----------------------------------------------------------------------");
console.log("- Eu saio para explorar o local onde nasci, Lingrave. Durante o meu trajeto, Tive que matar alguns esquisitóides que vieram para cima de mim.");
console.log("----------------------------Lingrave----------------------------------");
console.log("Inimigo morto. +200 Runas.");
moedas += 200;
exeperiencia += 200;
console.log(" ");
console.log("- Durante meu caminho eu encontro uma Igreja, Igreja de Ellen. Nela possuia uma lágrima sagrada, que tomando-a, me concedia Vida.")
pontosDeVida += 200;
console.log(" ");
console.log("- Nessa mesma igreja, havia um mercador nômade, Strauss. Ele me contou do que devo fazer adiante, e me vendeu algus items em troca de runas.");
console.log(" ");
console.log("Intens a venda:");
console.log("~~-------/-------~~");
console.log("Poção de Vida - 100 Runas");
console.log("Poção de cura - 300 Runas");
console.log("Banjo - 1400 Runas");
console.log("~~-------/-------~~");
console.log(" ");
console.log("- Levei uma poção de Vida, Pagando 100 Runas. Em seguida, uso-a.");
moedas -= 100;
pontosDeVida += 200;
console.log(" ")
console.log("- Na igreja, eu vou para um canto e treino com meus punhos alguns movimentos.")
exeperiencia += 500;
console.log("------------------");
console.log("Subiu de nível.");
console.log("------------------");
nivel++;
console.log("- Calejei meus punhos.");
let danoTotal = DANOBASE * 2;
console.log(" ")
console.log("- Preciso descançar. Faço uma fogueira e pego no sono.")
console.log(" ")
console.log(".")
console.log("..")
console.log("...")
console.log("Status Atual:")

//Status.
console.log("----------------------------------------------------------------------");
console.log(`Nível: ${nivel}.`);
console.log(`Pontos de vida: ${pontosDeVida}`);
console.log(`Runas: ${moedas}`);
console.log(`Experiência: ${exeperiencia}`);
console.log("----------------------------------------------------------------------");

let ataqueTotal = nivel + danoTotal;
let defesaTotal = DEFESABASE + (nivel / 2);

//Condições.
let vidaSuficiente = true;
let ataqueForte = true;
let nivelAvancado = false;
let podeEnfrentarGuardiao = vidaSuficiente && (ataqueForte || nivelAvancado);
console.log("- De manhã, segui o caminho que Strauss me disse. De longe avistei um humanoide Gigante guardando o portão da próxima área. Eu precisava mata-lo. Eu consigo?");
console.log(podeEnfrentarGuardiao);

console.log("- Mato o guardião e avanço.");
console.log("-------------------------Platos Altus-------------------------------");
console.log("- De longe vejo a térvore que a Vontade Maior guarda e proteje. Preciso entrar dentro dela, e matar o defensor do anel pristino.");
console.log("Preciso ficar mais forte para isso.");
console.log(" ");
console.log("-------------------")
console.log("9 meses se passaram.")
console.log("-------------------")
console.log(" ")

//Status.
nome = "Radagon, O maculado Sem renome."
nivel += 711;
pontosDeVida += 38524563;
moedas += 50695054;
exeperiencia += 545435639367;
let arma = "Martelo Sagrado Imbuído com chama frenética"

console.log("Status Atuais:")
console.log(`Nome: ${nome}`);
console.log("----------------------------------------------------------------------");
console.log(`Nível: ${nivel}.`);
console.log(`Pontos de vida: ${pontosDeVida}`);
console.log(`Runas: ${moedas}`);
console.log(`Experiência: ${exeperiencia}`);
console.log(`Arma: ${arma}`)
console.log("----------------------------------------------------------------------");
ataqueTotal = nivel + danoTotal;
defesaTotal = DEFESABASE + (nivel / 2);

console.log("- Muito tempo se passou. Estou dentro da térvore, de cara a cara com Marika, Consorte da vontade Maior. Consigo matar-la?");

let possoMatarMarika = true;
console.log(possoMatarMarika);

console.log("Luto com Marika, matando-a e pegando a posse do anel pristino, virando o novo consorte da vontade maior e o Deus do novo mundo.");

//Status.
nome = "Ragadon, Lord do novo mundo.";
console.log(" ")
console.log("------------------------------------------")
console.log("Status:");
console.log(nome);
console.log("------------------------------------------")
console.log(" ")
console.log("Fim.")
