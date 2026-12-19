---
type: Ontology
title: サンプル 04 会員割引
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
      "dct:title": "サンプル 04 会員割引",
      "rdfs:comment": "購入者と注文を別々の個体として扱います。"
    },
    {
      "@id": "ex:source/policy",
      "@type": "dct:BibliographicResource",
      "dct:identifier": "policy",
      "dct:title": "会員割引のルール（架空）"
    },
    {
      "@id": "ex:total",
      "@type": [
        "owl:DatatypeProperty",
        "owl:FunctionalProperty"
      ],
      "rdfs:label": "商品合計（円）",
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
      "rdfs:label": "購入者"
    },
    {
      "@id": "ex:active",
      "@type": [
        "owl:DatatypeProperty",
        "owl:FunctionalProperty"
      ],
      "rdfs:label": "会員資格が有効か",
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
      "rdfs:label": "累計購入回数",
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
      "skos:prefLabel": "優待会員",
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
      "rdfs:comment": "会員資格と購入回数は購入者の情報です。"
    },
    {
      "@id": "ex:DiscountOrder",
      "@type": "owl:Class",
      "dct:source": [
        {
          "@id": "ex:source/policy"
        }
      ],
      "skos:prefLabel": "会員割引の対象注文",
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
      "rdfs:comment": "buyer には購入者の ID を指定します。例: aki"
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
