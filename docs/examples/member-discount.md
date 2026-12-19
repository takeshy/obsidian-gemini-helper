---
type: Ontology
title: Member discount
tags: [ontology, sample]
---

```jsonld
{
  "@context": {
    "owl": "http://www.w3.org/2002/07/owl#",
    "rdfs": "http://www.w3.org/2000/01/rdf-schema#",
    "xsd": "http://www.w3.org/2001/XMLSchema#",
    "skos": "http://www.w3.org/2004/02/skos/core#",
    "dct": "http://purl.org/dc/terms/",
    "onto": "https://github.com/takeshy/onto-ts#",
    "ex": {
      "@id": "https://example.org/samples/member-discount#",
      "@prefix": true
    }
  },
  "@graph": [
    {
      "@id": "https://example.org/samples/member-discount#",
      "@type": "owl:Ontology",
      "dct:title": "Member discount",
      "rdfs:comment": "Represent each buyer and order as separate individuals."
    },
    {
      "@id": "ex:source/policy",
      "@type": "dct:BibliographicResource",
      "dct:identifier": "policy",
      "dct:title": "Sample membership policy"
    },
    {
      "@id": "ex:total",
      "@type": [
        "owl:DatatypeProperty",
        "owl:FunctionalProperty"
      ],
      "rdfs:label": "Order total (JPY)",
      "rdfs:range": {
        "@id": "xsd:integer"
      }
    },
    {
      "@id": "ex:buyer",
      "@type": [
        "owl:ObjectProperty",
        "owl:FunctionalProperty"
      ],
      "rdfs:label": "Buyer"
    },
    {
      "@id": "ex:active",
      "@type": [
        "owl:DatatypeProperty",
        "owl:FunctionalProperty"
      ],
      "rdfs:label": "Active membership",
      "rdfs:range": {
        "@id": "xsd:boolean"
      }
    },
    {
      "@id": "ex:purchases",
      "@type": [
        "owl:DatatypeProperty",
        "owl:FunctionalProperty"
      ],
      "rdfs:label": "Purchase count",
      "rdfs:range": {
        "@id": "xsd:integer"
      }
    },
    {
      "@id": "ex:PreferredMember",
      "@type": "owl:Class",
      "dct:source": [
        {
          "@id": "ex:source/policy"
        }
      ],
      "skos:prefLabel": "Preferred member",
      "owl:equivalentClass": {
        "@type": "owl:Class",
        "owl:intersectionOf": {
          "@list": [
            {
              "@type": "owl:Restriction",
              "owl:onProperty": {
                "@id": "ex:active"
              },
              "owl:hasValue": true
            },
            {
              "@type": "owl:Restriction",
              "owl:onProperty": {
                "@id": "ex:purchases"
              },
              "owl:someValuesFrom": {
                "@type": "rdfs:Datatype",
                "owl:onDatatype": {
                  "@id": "xsd:integer"
                },
                "owl:withRestrictions": {
                  "@list": [
                    {
                      "xsd:minInclusive": 5
                    }
                  ]
                }
              }
            }
          ]
        }
      },
      "rdfs:comment": "Record membership and purchase count on the buyer."
    },
    {
      "@id": "ex:DiscountOrder",
      "@type": "owl:Class",
      "dct:source": [
        {
          "@id": "ex:source/policy"
        }
      ],
      "skos:prefLabel": "Eligible order",
      "owl:equivalentClass": {
        "@type": "owl:Class",
        "owl:intersectionOf": {
          "@list": [
            {
              "@type": "owl:Restriction",
              "owl:onProperty": {
                "@id": "ex:total"
              },
              "owl:someValuesFrom": {
                "@type": "rdfs:Datatype",
                "owl:onDatatype": {
                  "@id": "xsd:integer"
                },
                "owl:withRestrictions": {
                  "@list": [
                    {
                      "xsd:minInclusive": 3000
                    }
                  ]
                }
              }
            },
            {
              "@type": "owl:Restriction",
              "owl:onProperty": {
                "@id": "ex:buyer"
              },
              "owl:someValuesFrom": {
                "@id": "ex:PreferredMember"
              }
            }
          ]
        }
      },
      "rdfs:comment": "Set buyer to the buyer’s ID, such as aki."
    }
  ]
}
```

```json
{
  "individuals": {
    "aki": {
      "values": {
        "active": true,
        "purchases": 5
      }
    },
    "ren": {
      "values": {
        "active": true
      }
    },
    "orderA": {
      "values": {
        "total": 4500,
        "buyer": "aki"
      }
    },
    "orderB": {
      "values": {
        "total": 2999,
        "buyer": "aki"
      }
    },
    "orderC": {
      "values": {
        "total": 4500,
        "buyer": "ren"
      }
    }
  },
  "expected": {
    "orderA": {
      "DiscountOrder": "entailed"
    },
    "orderB": {
      "DiscountOrder": "refuted"
    },
    "orderC": {
      "DiscountOrder": "unknown"
    },
    "aki": {
      "PreferredMember": "entailed"
    },
    "ren": {
      "PreferredMember": "unknown"
    }
  }
}
```
