package com.example

class RostlinyController
{

    static responseFormats = ['json']

    def index()
    {
        def servisKvetinek = new ServisKvetinek()
        respond servisKvetinek.listAll()
    }

    def save()
    {
        def servisKvetinek = new ServisKvetinek()
        def data = request.JSON
        respond servisKvetinek.create(
                data.jmeno,
                data.barva,
                data.lokace,
                data.frekvenceZalevani as Integer
        )
    }

    def update()
    {
        def servisKvetinek = new ServisKvetinek()
        def data = request.JSON
        Long id = params.id as Long
        respond servisKvetinek.update(
                id,
                data.jmeno,
                data.barva,
                data.lokace,
                data.frekvenceZalevani as Integer
        )
    }

    def zalit()
    {
        def servisKvetinek = new ServisKvetinek()
        Long id = params.id as Long
        respond servisKvetinek.zalit(id)
    }

    def upalit()  // smazat
    {
        def servisKvetinek = new ServisKvetinek()
        Long id = params.id as Long
        servisKvetinek.upalit(id)
        render status: 200
    }
}