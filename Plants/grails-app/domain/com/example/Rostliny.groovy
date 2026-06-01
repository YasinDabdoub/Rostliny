package com.example

class Rostliny
{
    String jmeno
    String barva
    String lokace
    Integer frekvenceZalevani
    Date naposledyZalevano

    static constraints =
            {
        jmeno blank: false
        barva nullable: true
        lokace nullable: true
        frekvenceZalevani nullable: false
        naposledyZalevano nullable: true
    }
}