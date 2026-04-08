class Node {
    constructor(texto, nivel, salto, id, parent) {
        this.texto = texto;
        this.nivel = nivel;
        this.salto = salto;
        this.id = id;

        if (parent != null) {
            this.setParent(parent);
        }

        this.hijos      = [];
        this.longitud   = 0;
        this.distance   = 0;
        this.posReal    = {x:0, y:0};
        this.posLog     = {x:0, y:0};
    }

    setParent(parent) {
        this.parent = parent;
        this.parent.hijos.push(this);
    }
    // padre = new Node("Padre", 0, 0, 0, null);
    // hijo = new Node("Hijo", 1, 1, 0, padre);
    
    // padre.texto = "Nuevo Texto";
};

//Limitación: [input] no puede ser especial para RegExp
//Devuelve una lista de objetos, dichos objetos tienen una correspondencia unívoca con los nodos.
function parse(input, spechar) {
    let tokens = []

    let RE_niveles = new RegExp(`^${spechar}+`, "g");
    lines = input.split("\n");

    for (let i=0; i<lines.length; i++)
    {
        line = lines[i];

        nivel = 0;
        salto = 0;

        matches = line.match(RE_niveles);
        
        if (matches != null) {
            inicio = matches[0];
            nivel = Math.floor(inicio.length / spechar.length);

            line = line.slice(inicio.length);
        }

        matches = line.match(/@(\d+)$/);

        if (matches != null) {
            final = matches[1];
            salto = Number(final);

            line = line.slice(0, line.length - matches[0].length);
        }
        
        tokens.push({texto: line, nivel: nivel, salto: salto});
    }

    return tokens;
}

const input = document.getElementById("entrada").textContent;
tokens = parse(input, "    ");

for (let i=0; i<tokens.length; i++)
{
    console.log(`"${tokens[i].texto}": ${tokens[i].nivel}, ${tokens[i].salto}`);
}