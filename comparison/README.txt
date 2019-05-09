1. To get the list of websites in HakuNeko open the developer console and run:

`
let dump = Engine.Connectors.map( c => {
    return {
        id: c.id,
        label: c.label,
        website: c.url
    };
} )
.filter( c => c.website )
.sort( ( a, b ) => {
    return ( a.website.toLowerCase() < b.website.toLowerCase() ? -1 : 1 );
} );
JSON.stringify( dump/*, null, 2*/ );
`

2. From FMD get the list with a hacked version of FMD that will dump the list in config/modules.json after starting FMD

3. Run compare.js with node to get the output HTML file