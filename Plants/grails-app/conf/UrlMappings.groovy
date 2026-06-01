class UrlMappings
{
    static mappings =
            {
        "/$controller/$action?/$id?(.$format)?"{
            constraints {
            }
        }
        "500"(view: '/error')
        "404"(view: '/notFound')
    }
}

// backend trval treba tyden zprovoznit, strasne moc se tesim jak frontend bude trvat rok

// vytvareni nove kvetiny:
//  curl -X POST http://localhost:8080/rostliny/save \
//  -H "Content-Type: application/json" \
//  -d '{"jmeno":"*","barva":"*","lokace":"*","delka":*,"frekvenceZalevani":*}'

// zalevani:
// curl "http://localhost:8080/rostliny/zalit?id=*"

// mazani:
// curl "http://localhost:8080/rostliny/upalit?id=*"