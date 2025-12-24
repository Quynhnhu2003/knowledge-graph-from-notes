export function generateGraph({ title, terms }: {
    title: string;
    terms: string[];
  }) {
    const nodes = [];
    const links = [];
  
    nodes.push({
      id: title,
      label: title,
      level: 0,
      domain: title,
    });
  
    terms.forEach(term => {
      nodes.push({
        id: term,
        label: term,
        level: 1,
        domain: title,
      });
  
      links.push({
        source: title,
        target: term,
        type: "note",
      });
    });
  
    for (let i = 0; i < terms.length - 1; i++) {
      links.push({
        source: terms[i],
        target: terms[i + 1],
        type: "sequence",
      });
    }
  
    return { nodes, links };
  }
  