package com.example

import grails.gorm.transactions.Transactional

@Transactional
class ServisKvetinek
{

    List<Rostliny> listAll()
    {
        Rostliny.list()
    }

    Rostliny create(String jmeno, String barva, String lokace, Integer frekvenceZalevani)
    {
        new Rostliny(
                jmeno: jmeno,
                barva: barva,
                lokace: lokace,
                frekvenceZalevani: frekvenceZalevani,
                naposledyZalevano: null
        ).save(flush: true)
    }

    Rostliny update(Long id, String jmeno, String barva, String lokace, Integer frekvenceZalevani)
    {
        Rostliny rostliny = Rostliny.get(id)
        rostliny.jmeno = jmeno
        rostliny.barva = barva
        rostliny.lokace = lokace
        rostliny.frekvenceZalevani = frekvenceZalevani
        rostliny.save(flush: true)
    }

    Rostliny zalit(Long id)
    {
        Rostliny rostliny = Rostliny.get(id)
        rostliny.naposledyZalevano = new Date()
        rostliny.save(flush: true)
    }

    void upalit(Long id)
    {
        Rostliny rostliny = Rostliny.get(id)
        rostliny.delete(flush: true)
    }
}