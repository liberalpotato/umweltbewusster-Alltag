/**
 * Übersicht der Alltagsgegenstände. Bereiche mit `aktiv: false` erscheinen als „kommt bald“.
 * Unterkategorien werden nach und nach befüllt.
 */
export interface Unterkategorie {
  slug: string;
  name: string;
  /**
   * Florians Wunschvorstellung: Wie sähe das nachhaltigste Modell für diese Kategorie aus?
   * Gibt nur Florian vor (2026-11-15). Erscheint als Kasten oben auf der Kategorieseite.
   */
  wunsch?: { text: string; schritte: string[] };
}

export interface AlltagsBereich {
  slug: string;
  name: string;
  beschreibung: string;
  icon: 'kleidung' | 'bad' | 'haushalt' | 'kueche' | 'garten' | 'reisen' | 'wohnen' | 'schlafen' | 'geraete';
  /** Erkennungsfarbe des Bereichs (Magazin-Look), siehe .farbe-* in global.css */
  farbe: 'beere' | 'himmel' | 'orange' | 'sonne' | 'mint' | 'lila' | 'petrol' | 'nacht' | 'stahl';
  aktiv: boolean;
  unterkategorien: Unterkategorie[];
}

export const alltagsBereiche: AlltagsBereich[] = [
  {
    slug: 'kleidung',
    name: 'Kleidung & Accessoires',
    beschreibung: 'Von Unterwäsche bis Jacke, dazu Schuhe, Accessoires und Taschen.',
    icon: 'kleidung',
    farbe: 'beere',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'unterwaesche',
        name: 'Unterwäsche',
        wunsch: {
          text: 'Unterwäsche ist ein Verschleißteil, und reparieren will sie niemand. Die ideale Unterhose hält trotzdem lange, trägt sich angenehm und ist so gebaut, dass am Ende jedes Teil in einen Kreislauf kommt. Der Hersteller erklärt offen, wie das funktioniert.',
          schritte: [
            'Du trägst eine bequeme Unterhose, die lange hält.',
            'Stoff und Gummibund lassen sich trennen: Der Stoff gehört in den biologischen Kreislauf, der Bund in den technischen, oder beides ist aus einem Material, das sich wieder zu neuer Unterwäsche verarbeiten lässt.',
            'Ist sie verschlissen, nimmt der Hersteller sie zurück.',
            'Der Hersteller erklärt, was daraus wird: neue Unterwäsche aus dem alten Garn oder guter Kompost.',
            'Der Hersteller macht offen, welche Kosten die Unterhose der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch beim Anbau, Giftstoffe aus Färben und Ausrüsten und Mikroplastik aus Elasthan und Kunstfasern beim Waschen. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'socken',
        name: 'Socken',
        wunsch: {
          text: 'Socken nutzen sich schnell ab, und beim Tragen und Waschen reiben sie Fasern ab. Die ideale Socke hält lange und besteht nur aus Fasern, die in der Natur unschädlich abgebaut werden. Am Ende macht der Hersteller daraus neue Socken oder guten Kompost und erklärt offen, wie.',
          schritte: [
            'Du trägst eine bequeme Socke, die an Ferse und Spitze lange hält.',
            'Abrieb beim Tragen und Waschen schadet nicht, weil alle Fasern biologisch abbaubar sind. Gefärbt wird ohne Schadstoffe, oder die Socke bleibt naturfarben.',
            'Ist sie verschlissen, nimmt der Hersteller sie zurück.',
            'Der Hersteller spinnt aus alten Socken neues Garn für neue Socken. Geht das nicht, kommt das Material nachweisbar in guten Kompost.',
            'Der Hersteller macht offen, welche Kosten die Socke der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Giftstoffe aus dem Färben und Mikroplastik aus Polyamid und Elasthan. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 't-shirts',
        name: 'T-Shirts',
        wunsch: {
          text: 'T-Shirts sind Verschleißteile: Wie Socken bekommen sie mit der Zeit Löcher. Das ideale T-Shirt hält trotzdem lange, sieht modern aus und hat einen modernen Schnitt. Und der Hersteller erklärt offen, wie das Shirt am Ende in einen Kreislauf kommt.',
          schritte: [
            'Du trägst ein modernes Shirt, das lange hält.',
            'Ist es verschlissen, weißt du genau, wohin damit.',
            'Biologisch: Der Hersteller erklärt, wie das Shirt verrottet und wozu es dann dient.',
            'Technisch: Der Hersteller zeigt, wie aus dem alten Shirt ein neues wird.',
            'Der Hersteller macht offen, welche Kosten das Shirt der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch beim Anbau, Giftstoffe aus Färben und Ausrüsten und Mikroplastik, falls Kunstfasern beim Waschen abreiben. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'pullover-hoodies',
        name: 'Pullover & Hoodies',
        wunsch: {
          text: 'Pullover und Hoodies sind Gebrauchskleidung für kalte Tage. Der ideale Pullover hält viele Winter, pillt kaum und lässt sich reparieren. Am Ende kommt jedes Teil in einen Kreislauf: Wolle oder Baumwolle in den biologischen, Reißverschluss und Fäden in den technischen oder biologischen. Der Hersteller erklärt offen, wie das geht.',
          schritte: [
            'Du trägst einen Pullover oder Hoodie, der viele Winter hält, nicht pillt und seine Form behält.',
            'Geht etwas kaputt, etwa ein Reißverschluss, ein Loch oder ein Bündchen, repariert der Hersteller es einfach und transparent.',
            'Jedes Teil ist so gebaut, dass der Hersteller es trennen und zurückführen kann: Wolle und Baumwolle in den biologischen Kreislauf, Reißverschluss und Kunstfasern in den technischen.',
            'Ist er verschlissen, nimmt der Hersteller ihn zurück und macht aus dem Garn neue Pullover oder aus den Naturfasern guten Kompost.',
            'Der Hersteller macht offen, welche Kosten der Pullover der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch beim Baumwollanbau, Weidefläche und Methan bei Wolle, Giftstoffe aus Färben und Ausrüsten und Mikroplastik aus Fleece und Mischfasern beim Waschen. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'jeans',
        name: 'Jeans',
        wunsch: {
          text: 'Eine Jeans kann viele Jahre halten, wenn man sie repariert. Ideal wäre deshalb eine Jeans, die Eigentum des Herstellers bleibt. Er repariert sie kostenlos und macht am Ende aus der alten Jeans eine neue.',
          schritte: [
            'Du nutzt die Jeans, sie gehört weiter dem Hersteller.',
            'Reißt sie oder geht ein Knopf ab, repariert der Hersteller sie kostenlos.',
            'Ist sie ganz verschlissen, gibst du sie zurück.',
            'Der Hersteller macht aus dem Stoff neue Jeans. Stretch ist nur erlaubt, wenn er das Material trotzdem wiederverwenden kann.',
            'Der Hersteller macht offen, welche Kosten die Jeans der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch beim Baumwollanbau, Giftstoffe aus Färben und Used-Look und Mikroplastik aus Stretchfasern. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'hosen-zuhause',
        name: 'Gemütliche Hosen für Zuhause',
        wunsch: {
          text: 'Wie bei der Jeans: Die gemütliche Hose bleibt Eigentum des Herstellers. Ist sie durchgesessen, nimmt er sie zurück und macht daraus neue Hosen. Jedes Teil geht in einen Kreislauf, der Stoff zum Beispiel biologisch, der Gummizug technisch.',
          schritte: [
            'Du trägst die Hose zu Hause, sie gehört weiter dem Hersteller.',
            'Ist sie verschlissen, gibst du sie zurück.',
            'Der Hersteller trennt die Teile: Stoff und Garn gehen zu neuem Garn oder sicher in den Kompost, Gummizug und Kordel in den technischen Kreislauf.',
            'Aus dem Material entstehen neue Hosen. Stretch ist nur erlaubt, wenn der Hersteller es trotzdem wiederverwenden kann.',
            'Der Hersteller macht offen, welche Kosten die Hose der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Giftstoffe aus dem Färben und Mikroplastik aus Gummizug und Stretch beim Waschen. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'hosen',
        name: 'Andere Hosen (Chinos & Co.)',
        wunsch: {
          text: 'Wie bei der Jeans: Die Hose bleibt Eigentum des Herstellers. Er repariert sie kostenlos und macht am Ende aus der alten Hose eine neue. Jedes Teil geht in einen Kreislauf, der Stoff biologisch oder technisch, Knöpfe und Reißverschluss technisch.',
          schritte: [
            'Du nutzt die Hose, sie gehört weiter dem Hersteller.',
            'Reißt sie oder geht ein Knopf ab, repariert der Hersteller sie kostenlos.',
            'Ist sie ganz verschlissen, gibst du sie zurück.',
            'Der Hersteller trennt die Teile und macht aus dem Stoff neue Hosen. Stretch ist nur erlaubt, wenn er das Material trotzdem wiederverwenden kann.',
            'Der Hersteller macht offen, welche Kosten die Hose der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Giftstoffe aus Färben und Ausrüsten und Mikroplastik aus Kunstfasern. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'jacken',
        name: 'Jacken',
        wunsch: {
          text: 'Eine Jacke soll lange halten und am Ende in einen echten Kreislauf gehen, biologisch oder technisch. Der Hersteller erklärt offen, wie dieser Kreislauf funktioniert.',
          schritte: [
            'Die Jacke ist so gebaut, dass sie viele Jahre hält.',
            'Technischer Kreislauf: Die Jacke bleibt Eigentum des Herstellers. Nur so ist sicher, dass sie am Ende wirklich zu neuem Material wird.',
            'Biologischer Kreislauf: Der Hersteller sagt genau, wie die Jacke zurück in die Natur kommt.',
            'In beiden Fällen zeigt der Hersteller transparent, was mit der Jacke passiert.',
            'Der Hersteller macht offen, welche Kosten die Jacke der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Mikroplastik aus Kunstfasern und Beschichtungen und Giftstoffe wie PFAS aus der Imprägnierung. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'schuhe',
        name: 'Schuhe',
        wunsch: {
          text: 'Die Sohle nutzt sich ab, der Rest des Schuhs kann viel länger halten. Ideal wäre deshalb ein Schuh, den der Hersteller nur vermietet. Er bleibt Eigentümer und kümmert sich darum, dass der Schuh möglichst lange genutzt wird.',
          schritte: [
            'Du mietest den Schuh, statt ihn zu kaufen.',
            'Ist er abgenutzt oder gefällt er dir nicht mehr, gibst du ihn zurück.',
            'Der Hersteller prüft ihn, reinigt ihn, repariert ihn und erneuert die Sohle.',
            'Dann geht der Schuh an die nächste Person.',
            'Der Hersteller macht offen, welche Kosten der Schuh der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Mikroplastik aus dem Sohlenabrieb und Giftstoffe aus Gerben, Kleben und Färben. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'sportkleidung',
        name: 'Sportkleidung',
        wunsch: {
          text: 'Sportkleidung wird verschwitzt, oft gewaschen und nutzt sich ab. Dabei lösen sich Fasern. Das ist in Ordnung, wenn der Hersteller dafür eine Lösung hat: Die Fasern bauen sich in der Natur ab oder der Hersteller sorgt dafür, dass sie nicht in die Umwelt gelangen. Shirts, Hosen und Jacken bleiben am besten Eigentum des Herstellers, dann kommen sie sicher zurück.',
          schritte: [
            'Du trainierst in der Kleidung, sie gehört weiter dem Hersteller. Sie riecht auch nach dem Schwitzen nicht unangenehm.',
            'Abrieb beim Tragen und Waschen schadet nicht, weil die Fasern biologisch abbaubar sind. Bei Kunstfasern gibt es dafür bisher keine Lösung. Dort muss der Hersteller erklären, wie er Mikroplastik verhindert.',
            'Ist ein Teil verschlissen, gibst du es zurück.',
            'Der Hersteller trennt die Teile: Stoff zu neuem Garn oder in den Kompost, Gummibund, Reißverschluss und Kunstfaser in den technischen Kreislauf. Daraus entstehen neue Sportteile.',
            'Der Hersteller macht offen, welche Kosten die Sportkleidung der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Mikroplastik aus Abrieb und Wäsche, Giftstoffe aus dem Färben und PFAS aus der Imprägnierung. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      { slug: 'accessoires', name: 'Accessoires' },
      {
        slug: 'muetzen',
        name: 'Mützen',
        wunsch: {
          text: 'Eine Mütze soll warm halten, lange nutzbar sein und am Ende in einen Kreislauf zurückkehren. Der Hersteller erklärt offen, welche Fasern drin sind und wie sie zurückkommen.',
          schritte: [
            'Die Mütze besteht aus einer Faser, die sich in der Natur abbaut (zum Beispiel Bio-Baumwolle oder Wolle ohne Tierleid), oder aus Material, das der Hersteller zu neuer Mütze machen kann.',
            'Keine Mischung aus Natur- und Kunstfaser, die sich nicht mehr trennen lässt.',
            'Der Hersteller nimmt die alte Mütze zurück und sagt genau, was daraus wird: Kompost oder neues Garn.',
            'Kunstfaser-Mützen verlieren beim Waschen Mikroplastik. Dafür gibt es bisher keine Lösung, der Hersteller muss erklären, wie er das verhindert.',
            'Der Hersteller macht offen, welche Kosten die Mütze der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Giftstoffe aus dem Färben und Mikroplastik aus Kunstfasern. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'kappen',
        name: 'Kappen',
        wunsch: {
          text: 'Eine Kappe besteht aus vielen kleinen Teilen: Stoff, Schirm, Verschluss, Garn. Jedes Teil gehört am Ende in einen biologischen oder einen technischen Kreislauf. Der Hersteller erklärt offen, wie das funktioniert.',
          schritte: [
            'Stoff aus Bio-Baumwolle oder Wolle für den biologischen Kreislauf, Schirmeinlage und Verschluss so gewählt, dass sie sich abtrennen lassen.',
            'Der Schirm ist nicht mit dem Stoff verklebt, sondern lässt sich vom Hersteller trennen.',
            'Der Hersteller nimmt die alte Kappe zurück, trennt die Teile und führt sie in den passenden Kreislauf.',
            'Wer die Kappe nicht mehr mag, kann sie zurückgeben, der Hersteller verkauft sie weiter oder arbeitet sie auf.',
            'Der Hersteller macht offen, welche Kosten die Kappe der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch (vor allem Baumwolle), Giftstoffe aus Färben und Beschichten und Mikroplastik aus Kunstfasern. Am besten trägt er diese Kosten selbst. „Bäume pflanzen“ ersetzt diesen Schritt nicht.',
          ],
        },
      },
      {
        slug: 'handschuhe',
        name: 'Handschuhe',
        wunsch: {
          text: 'Handschuhe nutzen sich an den Fingerspitzen und Handflächen schnell ab und sind oft aus mehreren Materialien gebaut. Gute Handschuhe sind so gestaltet, dass der Hersteller sie repariert und am Ende jedes Teil in einen Kreislauf zurückführt.',
          schritte: [
            'Der Handschuh ist aus einem Material oder aus Materialien, die sich trennen lassen, kein verklebter Mix aus Wolle, Acryl und Polyester.',
            'Verschleißstellen wie Fingerspitzen und Handfläche sind reparierbar oder austauschbar, der Hersteller bietet das an.',
            'Technischer Kreislauf: Der Handschuh bleibt Eigentum des Herstellers oder kommt zurück und wird zu neuem Garn. Biologischer Kreislauf: Der Hersteller sagt genau, wie er kompostiert wird.',
            'Leder nur mit Florians fünf Bedingungen: chromfrei gegerbt, ohne Kunststoffbeschichtung, Abbautest, Rücknahme, tauschbare Teile.',
            'Der Hersteller macht offen, welche Kosten der Handschuh der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Giftstoffe aus Gerben, Färben und Imprägnieren und Mikroplastik aus Kunstfasern. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'taschen',
        name: 'Taschen',
        wunsch: {
          text: 'Eine Tasche zum Ausgehen soll lange schön bleiben und am Ende nicht im Müll landen. Sie ist so gebaut, dass der Hersteller jedes Teil wieder in den biologischen oder den technischen Kreislauf bringen kann. Der Hersteller erklärt offen, wie das funktioniert.',
          schritte: [
            'Jedes Teil gehört in einen Kreislauf, zum Beispiel Reißverschluss in den technischen und Garn in den biologischen. Kein Kunstleder-Mix, der sich nicht mehr trennen lässt.',
            'Geht etwas kaputt, repariert der Hersteller sie, zum Beispiel Reißverschluss oder Gurt.',
            'Brauchst du sie nicht mehr, nimmt der Hersteller sie zurück.',
            'Er macht daraus eine neue Tasche oder bringt das Material nachweisbar zurück in einen Kreislauf.',
            'Der Hersteller macht offen, welche Kosten die Tasche der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Giftstoffe aus Gerben und Beschichten und Mikroplastik aus Kunstfasern. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'wohnen',
    name: 'Wohnen & Licht',
    beschreibung: 'Lampen, Möbel und alles, was in der Wohnung lange halten soll.',
    icon: 'wohnen',
    farbe: 'petrol',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'stehlampen',
        name: 'Stehlampen',
        wunsch: {
          text: 'Am besten bleibt die Lampe im Eigentum des Herstellers. Nur so ist sicher, dass alle Teile der Lampe wirklich nachverfolgbar recycelt werden. Ein Programm für gebrauchte oder generalüberholte Lampen lässt sich damit gut verbinden. Philips hat so etwas am Flughafen Schiphol schon gemacht: Philips bleibt Eigentümer der Leuchten, der Flughafen zahlt für das Licht.',
          schritte: [
            'Du bekommst das Licht, die Lampe gehört weiter dem Hersteller.',
            'Geht ein Teil kaputt, auch die LED, tauscht der Hersteller es aus und bringt das alte Teil zurück in den technischen Kreislauf.',
            'Brauchst du die Lampe nicht mehr, geht sie zurück. Der Hersteller bereitet sie auf und gibt sie generalüberholt weiter.',
            'Was gar nicht mehr geht, recycelt er nachverfolgbar. Die Stehkonstruktion ist dafür aus sortenreinem Material, nicht aus Mischmaterial.',
            'Der Hersteller macht offen, welche Kosten die Lampe der Allgemeinheit aufbürdet: CO₂, Giftstoffe aus Rohstoffabbau und Metallverarbeitung und Elektroschrott aus LED und Netzteil. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'sofas',
        name: 'Sofas',
        wunsch: {
          text: 'Ein Sofa steht viele Jahre im Wohnzimmer. Abgenutzt sind meist nur Bezug und Polster, das Gestell hält viel länger. Ideal ist deshalb ein Sofa, das Eigentum des Herstellers bleibt. Er tauscht abgenutzte Teile aus und weiß bei jedem Teil, in welchen Kreislauf es zurückgeht.',
          schritte: [
            'Du nutzt das Sofa, es gehört weiter dem Hersteller.',
            'Ist der Bezug abgenutzt oder das Polster durchgesessen, tauscht der Hersteller nur dieses Teil aus. Nichts ist verklebt.',
            'Holz, Wolle, Leinen und Naturlatex gehen zurück in den biologischen Kreislauf. Federn, Beschläge und Stahl gehen in den technischen Kreislauf.',
            'Brauchst du das Sofa nicht mehr, holt der Hersteller es ab, bereitet es auf und gibt es weiter.',
            'Der Hersteller macht offen, welche Kosten das Sofa der Allgemeinheit aufbürdet: CO₂, Abholzung, Giftstoffe aus Schaumstoff, Flammschutzmitteln und Lacken und Mikroplastik aus Kunstfaserbezügen. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'esstische',
        name: 'Esstische',
        wunsch: {
          text: 'Ein guter Esstisch aus Massivholz kann Generationen halten. Man kann ihn abschleifen und neu ölen. Ideal ist ein Tisch, den der Hersteller zurücknimmt, aufarbeitet und weitergibt. Und am Ende weiß er, wohin jedes Teil geht.',
          schritte: [
            'Der Tisch ist aus Massivholz aus nachhaltiger Forstwirtschaft, geölt statt lackiert und ohne Spanplatte.',
            'Kratzer und Flecken schleifst du ab und ölst neu. Der Hersteller liefert Ersatzteile und hilft bei der Reparatur.',
            'Brauchst du den Tisch nicht mehr, nimmt der Hersteller ihn zurück, arbeitet ihn auf und gibt ihn weiter.',
            'Das Holz geht am Ende in den biologischen Kreislauf, ein Gestell aus Stahl in den technischen. Beides lässt sich ohne Werkzeugkiste trennen.',
            'Der Hersteller macht offen, welche Kosten der Tisch der Allgemeinheit aufbürdet: CO₂, Abholzung, Giftstoffe aus Leim und Lacken und lange Transportwege. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'schlafen',
    name: 'Schlafen',
    beschreibung: 'Kissen, Matratzen, Bettdecken und Bettwäsche.',
    icon: 'schlafen',
    farbe: 'nacht',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'nackenstuetzkissen',
        name: 'Nackenstützkissen',
        wunsch: {
          text: 'Ein Nackenstützkissen soll den Nacken gut stützen und viele Jahre seine Form halten. Ideal ist ein Kissen, bei dem der Hersteller jedes Teil wieder in einen Kreislauf bringen kann. Der Kern und der Bezug sind aus Naturmaterial, das sich nachweislich wieder abbaut, kleine technische Teile wie der Reißverschluss gehen zurück in den technischen Kreislauf. Und der Hersteller nimmt sein Kissen zurück, statt dass es im Restmüll verbrannt wird.',
          schritte: [
            'Der Kern stützt den Nacken aus Naturmaterial, zum Beispiel Naturlatex, TENCEL oder Hirse. Ein Test belegt, dass er sich abbaut. Kein Schaum aus Erdöl.',
            'Der Bezug ist aus TENCEL oder Bio-Baumwolle ohne Polyester. Der Reißverschluss lässt sich abtrennen und geht zurück in den technischen Kreislauf.',
            'Wird der Bezug alt, gibt es einen neuen. Wird der Kern weich, tauschst du nur den Kern, nicht das ganze Kissen.',
            'Brauchst du das Kissen nicht mehr, nimmt der Hersteller es zurück. Er kompostiert die Naturteile nachweislich und gibt die technischen Teile ins Recycling.',
            'Der Hersteller macht offen, welche Kosten das Kissen der Allgemeinheit aufbürdet: CO₂, Wasser und Pestizide beim Anbau, Entwaldung für Kautschukplantagen, Chemie bei der Verarbeitung und Mikroplastik aus Polyester. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'kopfkissen',
        name: 'Kopfkissen',
        wunsch: {
          text: 'Ein Kopfkissen soll gemütlich sein, den Kopf in der richtigen Höhe halten und viele Jahre locker bleiben. Ideal ist ein Kissen ganz aus Naturfasern, das du komplett waschen kannst und das der Hersteller am Ende zurücknimmt. Jedes Teil kommt dann wieder in einen Kreislauf: die Füllung und der Stoff in den biologischen, der Reißverschluss in den technischen.',
          schritte: [
            'Die Füllung ist aus Naturmaterial, zum Beispiel TENCEL, Bio-Baumwolle, Kapok, Reste von Naturlatex oder recycelte Daunen. Kein Polyester.',
            'Die Füllmenge lässt sich anpassen, und das ganze Kissen lässt sich waschen. Wird die Füllung platt, füllst du nach, statt ein neues Kissen zu kaufen.',
            'Bezug, Nähgarn und Etikett bauen sich nachweislich ab, ein Test belegt es. Den Reißverschluss trennt der Hersteller ab, er geht zurück in den technischen Kreislauf.',
            'Brauchst du das Kissen nicht mehr, nimmt der Hersteller es zurück. Daunen werden zu neuen Kissen, Pflanzenfasern werden nachweislich kompostiert.',
            'Der Hersteller macht offen, welche Kosten das Kissen der Allgemeinheit aufbürdet: CO₂, Wasser und Pestizide beim Anbau, Chemie beim Bleichen und Ausrüsten und Mikroplastik aus Polyester. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'kissenbezuege',
        name: 'Kissenbezüge',
        wunsch: {
          text: 'Ein Kissenbezug liegt jede Nacht an deinem Gesicht. Er soll sich gut anfühlen, viele Wäschen aushalten und frei von Schadstoffen sein. Ideal ist ein Bezug, der vollständig in den biologischen Kreislauf passt und den der Hersteller zurücknimmt.',
          schritte: [
            'Der Stoff ist aus TENCEL, Bio-Baumwolle oder Leinen, ohne Polyester und ohne giftige Farbstoffe.',
            'Knöpfe sind aus Steinnuss oder Holz statt aus Kunststoff. Auch Nähgarn und Etikett bauen sich ab, ein Test belegt es.',
            'Der Bezug hält viele Jahre und viele Wäschen bei 60 °C.',
            'Ist er verschlissen, schickst du ihn zurück. Der Hersteller macht neuen Stoff daraus oder kompostiert ihn nachweislich.',
            'Der Hersteller macht offen, welche Kosten der Bezug der Allgemeinheit aufbürdet: CO₂, Wasser und Pestizide beim Anbau, Chemie beim Färben und Bleichen und Mikroplastik, falls Kunstfasern beim Waschen abreiben. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'haushaltsgeraete',
    name: 'Haushaltsgeräte',
    beschreibung: 'Waschmaschine, Staubsauger und andere Geräte, die viele Jahre laufen sollen.',
    icon: 'geraete',
    farbe: 'stahl',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'waschmaschinen',
        name: 'Waschmaschinen',
        wunsch: {
          text: 'Ideal ist Waschen als Dienstleistung: Die Waschmaschine bleibt Eigentum des Herstellers, und er zahlt auch Strom und Wasser. Du zahlst nur für saubere Wäsche. Dann hat der Hersteller jeden Grund, die Maschine so sparsam, haltbar und reparierbar wie möglich zu bauen. Bosch vermietet Waschmaschinen schon und bleibt Eigentümer. Strom und Wasser zahlt bisher aber überall der Kunde.',
          schritte: [
            'Du zahlst pro Waschgang oder pro Monat, die Maschine gehört weiter dem Hersteller.',
            'Der Hersteller zahlt Strom und Wasser. Je sparsamer seine Maschine wäscht, desto mehr verdient er.',
            'Geht etwas kaputt, repariert er es schnell. Defekte Teile wie Motor, Pumpe oder Platine bereitet er auf oder bringt sie zurück in den technischen Kreislauf.',
            'Brauchst du die Maschine nicht mehr, holt er sie ab, bereitet sie auf und gibt sie weiter. Was nicht mehr geht, recycelt er sortenrein: Edelstahltrommel, Kupfer, Kunststoffe.',
            'Der Hersteller macht offen, welche Kosten die Maschine der Allgemeinheit aufbürdet: CO₂ aus Herstellung und Strom, Wasserverbrauch, Elektroschrott und Mikroplastik, das beim Waschen aus der Kleidung ins Abwasser gelangt. Am besten trägt er diese Kosten selbst, zum Beispiel mit einem eingebauten Mikroplastikfilter.',
          ],
        },
      },
    ],
  },
  {
    slug: 'bad-koerperpflege',
    name: 'Bad & Körperpflege',
    beschreibung: 'Zahnbürste, Seife, Duschgel, WC-Duft und mehr.',
    icon: 'bad',
    farbe: 'himmel',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'elektrische-zahnbuersten',
        name: 'Elektrische Zahnbürsten',
        wunsch: {
          text: 'Das Wichtigste zuerst: Eine Zahnbürste muss die Zähne zuverlässig sauber machen. Erst danach kommt die Nachhaltigkeit. Ideal ist ein Griff, der viele Jahre hält, und Köpfe, die in einen echten Kreislauf gehen.',
          schritte: [
            'Die Zahnbürste macht die Zähne zuverlässig sauber.',
            'Der Griff hält viele Jahre, den Akku tauschst du selbst.',
            'Alte Köpfe schickst du dem Hersteller zurück, und er macht daraus neue. Alles bleibt im technischen Kreislauf.',
            'Auch möglich: Die Köpfe gehen in den biologischen Kreislauf, nur der Griff bleibt im technischen.',
            'Der Hersteller macht offen, welche Kosten die Zahnbürste der Allgemeinheit aufbürdet: CO₂, Giftstoffe aus dem Abbau der Akku-Rohstoffe, Elektroschrott und Mikroplastik aus dem Borstenabrieb. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'handzahnbuersten',
        name: 'Handzahnbürsten',
        wunsch: {
          text: 'Auch hier gilt: Die Zahnbürste muss die Zähne zuverlässig sauber machen, erst danach kommt die Nachhaltigkeit. Für Reisen ist eine Handzahnbürste meistens praktischer.',
          schritte: [
            'Die Zahnbürste macht die Zähne zuverlässig sauber.',
            'Der Griff hält lange, nur der Kopf wird getauscht.',
            'Alte Köpfe gehen in einen echten Kreislauf: zurück zum Hersteller oder in den biologischen Kreislauf.',
            'Der Hersteller macht offen, welche Kosten die Zahnbürste der Allgemeinheit aufbürdet: CO₂, Plastikmüll und Mikroplastik aus dem Borstenabrieb. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'raumspray-bad',
        name: 'Duftspray fürs Bad (kurzfristig)',
        wunsch: {
          text: 'Das Wichtigste zuerst: Ein Spray darf deine Gesundheit nicht belasten. Es soll Geruch wirklich beseitigen, nicht nur überdecken. Ideal ist ein Mittel, das ohne Treibgas und ohne allergene Duftstoffe auskommt und trotzdem schnell wirkt.',
          schritte: [
            'Das Spray beseitigt den Geruch, statt ihn mit Duft zu überdecken.',
            'Es kommt ohne Duftstoffe aus, die Allergien auslösen können, und ohne Treibgas aus Erdöl.',
            'Alle Inhaltsstoffe sind offen deklariert, auch die Duftstoffe.',
            'Die Flasche ist nachfüllbar oder besteht aus Altmaterial, und der Hersteller nimmt sie zurück.',
            'Der Hersteller macht offen, welche Kosten das Spray der Allgemeinheit aufbürdet: CO₂, Belastung der Raumluft und Gewässer durch Duftstoffe und Treibgase, Verpackungsmüll. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'raumduft-bad',
        name: 'Raumduft fürs Bad (langfristig)',
        wunsch: {
          text: 'Das Wichtigste zuerst: Die Luft im Bad bleibt gesund. Ein Raumduft ersetzt kein Lüften und keine Reinigung. Ideal ist eine Lösung, die Geruchsquellen beseitigt und höchstens sparsam und ohne Allergene duftet.',
          schritte: [
            'Die Ursache des Geruchs wird beseitigt: Feuchtigkeit, Abfluss, Reinigung, Lüften.',
            'Wer trotzdem duften will, nutzt wenige Tropfen eines Öls ohne bekannte Allergene, und alle Stoffe sind offen deklariert.',
            'Der Duftspender hält viele Jahre und braucht weder Einwegkartuschen noch Strom oder Batterien.',
            'Nachfüllung kommt in Glas oder Altpapier, oder du füllst beim Hersteller nach.',
            'Der Hersteller macht offen, welche Kosten der Raumduft der Allgemeinheit aufbürdet: CO₂, flüchtige Stoffe in der Raumluft, Elektroschrott und Verpackungsmüll. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'haushalt-putzen',
    name: 'Haushalt & Putzen',
    beschreibung: 'Putzmittel, Spülmaschinen-Tabs, Wäsche, Mülleimer.',
    icon: 'haushalt',
    farbe: 'orange',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'spuelmaschinentabs',
        name: 'Spülmaschinentabs',
        wunsch: {
          text: 'Das Wichtigste zuerst: Das Geschirr wird zuverlässig sauber, und das Mittel schadet weder deiner Gesundheit noch dem Wasser. Ideal ist ein Tab, der nach dem Spülen vollständig in den biologischen Kreislauf zurückgeht.',
          schritte: [
            'Der Tab spült so gut wie die Testsieger der Stiftung Warentest.',
            'Er kommt ohne Duftstoffe und ohne andere Stoffe aus, die Allergien auslösen können.',
            'Alle Inhaltsstoffe bauen sich in der Kläranlage vollständig ab. Nichts bleibt im Wasser oder im Klärschlamm zurück.',
            'Um den Tab ist keine Folie, auch keine wasserlösliche. Die Packung ist aus Altpapier, oder du füllst beim Hersteller nach.',
            'Der Hersteller macht offen, welche Kosten das Spülmittel der Allgemeinheit aufbürdet: CO₂, Belastung der Gewässer, Kunststoff aus Folien und Rohstoffe wie Palmöl. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'spuelmaschinenpulver',
        name: 'Spülmaschinenpulver',
        wunsch: {
          text: 'Pulver kommt ohne Folie aus und lässt sich genau nach Bedarf dosieren. Ideal ist ein Pulver, das so gut spült wie die besten Tabs und vollständig in den biologischen Kreislauf zurückgeht.',
          schritte: [
            'Das Pulver spült so gut wie die Testsieger der Stiftung Warentest.',
            'Es kommt ohne Duftstoffe und ohne andere Stoffe aus, die Allergien auslösen können.',
            'Alle Inhaltsstoffe bauen sich in der Kläranlage vollständig ab.',
            'Die Packung ist aus Altpapier, oder du füllst sie beim Hersteller oder im Laden wieder auf.',
            'Der Hersteller macht offen, welche Kosten das Spülmittel der Allgemeinheit aufbürdet: CO₂, Belastung der Gewässer und Rohstoffe wie Palmöl. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'waschmittel',
        name: 'Waschmittel',
        wunsch: {
          text: 'Das Wichtigste zuerst: Die Wäsche wird zuverlässig sauber, und das Mittel schadet weder deiner Haut noch dem Wasser. Ideal ist ein Waschmittel, das vollständig in den biologischen Kreislauf zurückgeht und ohne Plastik verpackt ist.',
          schritte: [
            'Das Waschmittel wäscht so gut wie die Testsieger von Öko-Test und Stiftung Warentest, auch bei 30 °C.',
            'Es kommt ohne Duftstoffe und ohne andere Stoffe aus, die Allergien auslösen können.',
            'Alle Inhaltsstoffe bauen sich in der Kläranlage vollständig ab. Keine Phosphonate, keine synthetischen Polymere, kein Mikroplastik.',
            'Die Verpackung besteht aus Altpapier, oder du füllst beim Hersteller oder im Laden nach.',
            'Der Hersteller macht offen, welche Kosten das Waschmittel der Allgemeinheit aufbürdet: CO₂, Belastung der Gewässer, Palmöl und Verpackungsmüll. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'handspuelmittel',
        name: 'Handspülmittel',
        wunsch: {
          text: 'Das Wichtigste zuerst: Das Geschirr wird sauber, und das Mittel ist mild zur Haut. Ideal ist ein Konzentrat ohne Duftstoffe und ohne Konservierungsstoffe, das nach dem Spülen vollständig in den biologischen Kreislauf zurückgeht.',
          schritte: [
            'Das Mittel spült so gut wie die Testsieger von Öko-Test und Stiftung Warentest.',
            'Es kommt ohne Duftstoffe und ohne Konservierungsstoffe aus, die Allergien auslösen können.',
            'Alle Tenside bauen sich auch ohne Sauerstoff vollständig ab.',
            'Die Flasche besteht aus Altmaterial und lässt sich nachfüllen, oder du füllst beim Hersteller nach.',
            'Der Hersteller macht offen, welche Kosten das Spülmittel der Allgemeinheit aufbürdet: CO₂, Belastung der Gewässer, Kunststoff und Rohstoffe wie Palmöl. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'kueche',
    name: 'Küche',
    beschreibung: 'Besteck, Geschirr, Flaschen, Vorratsdosen und Küchengeräte.',
    icon: 'kueche',
    farbe: 'sonne',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'besteck',
        name: 'Besteck',
        wunsch: {
          text: 'Das Wichtigste zuerst: Das Besteck liegt gut in der Hand, schneidet, sieht schön aus und hält ein Leben lang. Die meisten geben Besteck nicht ab, weil es kaputt ist, sondern weil ihnen das Aussehen nicht mehr gefällt. Ideal ist deshalb ein Hersteller, der es zurücknimmt, aufbereitet und als „refurbished“ weiterverkauft.',
          schritte: [
            'Das Besteck gibt keine Schadstoffe ab, und es gibt eine Variante ohne Nickel für Allergiker. Keine Beschichtung löst sich ab.',
            'Es hält ein Leben lang und sieht auch nach Jahren gut aus. Fehlende Teile kaufst du jahrzehntelang nach.',
            'Gefällt dir dein Besteck nicht mehr, schickst du es einfach zurück und bekommst dafür einen Anreiz, zum Beispiel eine Gutschrift auf neues Besteck.',
            'Der Hersteller schleift die Messer nach, poliert Kratzer weg und verkauft das Besteck als „refurbished“ weiter. WMF Second Life macht das schon, bisher aber nur für Gastronomie.',
            'Was nicht mehr geht, schmilzt er zu neuem Besteck ein, mit Ökostrom und möglichst viel Schrott. Edelstahl lässt sich ohne Verbundteile beliebig oft recyceln.',
            'Der Hersteller macht offen, welche Kosten das Besteck der Allgemeinheit aufbürdet: CO₂ aus der Stahlherstellung, Giftstoffe aus dem Abbau von Nickel und Chrom und Energie fürs Polieren. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'garten',
    name: 'Garten & Balkon',
    beschreibung: 'Rasenmäher, Mähroboter, Werkzeug, Erde und Pflanzen.',
    icon: 'garten',
    farbe: 'mint',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'rasenmaeher',
        name: 'Rasenmäher',
        wunsch: {
          text: 'Am wichtigsten ist, dass der Mäher den Rasen sauber schneidet und dir die Arbeit abnimmt, viele Jahre hält und sich bei einem Defekt gut reparieren lässt, zum Beispiel vom Fachhändler um die Ecke. Ideal ist gemähter Rasen als Dienstleistung: Du zahlst fürs Mähen, nicht für das Gerät.',
          schritte: [
            'Das Gerät bleibt Eigentum des Herstellers oder Händlers. Du bekommst gemähten Rasen und keine Maschine in der Garage.',
            'Der Anbieter wartet, schärft und repariert vor Ort oder in der Nähe und ersetzt defekte Teile schnell.',
            'Akkus und Motoren sind so gebaut, dass sie getauscht, aufbereitet und am Ende in den technischen Kreislauf zurückgeführt werden. Metall, Kunststoff und Akkuzellen trennt der Hersteller sauber.',
            'Das Gerät ist leise und stößt keine Abgase aus.',
            'Der Hersteller macht offen, welche Kosten der Mäher der Allgemeinheit aufbürdet: CO₂ aus Herstellung und Strom, Rohstoffe für Akkus, Lärm und Abgase. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
      {
        slug: 'maehroboter',
        name: 'Mähroboter',
        wunsch: {
          text: 'Ein Mähroboter ist nur dann ein Gewinn, wenn er dir wirklich Arbeit abnimmt. Deshalb ist die beste Lösung gemähter Rasen als Dienstleistung: Ein Anbieter richtet den Roboter für dich ein, wartet ihn und zahlt am besten auch den Strom. Er stellt sich auf dein Leben im Garten ein, nicht umgekehrt.',
          schritte: [
            'Du zahlst für gemähten Rasen. Der Roboter bleibt Eigentum des Anbieters.',
            'Der Anbieter richtet den Roboter nach deinen Wünschen ein: Mähzeiten, Zonen und was im Garten steht. Baust du etwas auf, zum Beispiel ein Trampolin oder ein Beet, passt er die Karte an.',
            'Der Anbieter übernimmt Wartung, Messerwechsel und Winterlager, repariert schnell und ersetzt den Roboter bei einem Defekt. Den Strom zahlt am besten er.',
            'Auf Wunsch übernimmt er auch weitere Pflege, zum Beispiel Vertikutieren, Düngen oder Moos. Nur gemähter Rasen ist aber auch in Ordnung.',
            'Der Roboter schützt Igel und andere Tiere nachweislich, belegt durch einen unabhängigen Test, und mäht nur bei Tageslicht.',
            'Am Ende bereitet der Anbieter den Roboter auf. Akku und Teile gehen in den technischen Kreislauf.',
            'Der Anbieter macht offen, welche Kosten der Roboter der Allgemeinheit aufbürdet: CO₂ aus Herstellung und Strom, Rohstoffe für Akkus, Lärm und verletzte Wildtiere. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'freizeit-reisen',
    name: 'Freizeit & Reisen',
    beschreibung: 'Reisetasche, Rucksack, Sport- und Freizeitbedarf.',
    icon: 'reisen',
    farbe: 'lila',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'rucksaecke-sporttaschen',
        name: 'Rucksäcke',
        wunsch: {
          text: 'Ein Rucksack wird jeden Tag benutzt und soll viele Jahre halten. Ideal ist ein Rucksack, der so gebaut ist, dass der Hersteller jedes Teil wieder in einen Kreislauf bringen kann: in den biologischen oder in den technischen. Er muss nicht aus einem einzigen Material sein, aber kein Material darf verloren gehen. Noch besser: Der Rucksack bleibt Eigentum des Herstellers, dann ist sicher, dass er wirklich zurückkommt.',
          schritte: [
            'Jedes Teil gehört in einen Kreislauf: Reißverschluss und Verschluss zum Beispiel in den technischen, das Garn in den biologischen. Die Teile lassen sich leicht voneinander trennen.',
            'Geht etwas kaputt, gibt es Ersatzteile und eine Reparatur in deiner Nähe.',
            'Brauchst du ihn nicht mehr, gibst du ihn zurück. Der Hersteller prüft ihn und gibt ihn aufbereitet weiter.',
            'Was nicht mehr geht, trennt der Hersteller: Technische Teile werden zu neuem Material, biologische kehren nützlich in die Natur zurück.',
            'Der Hersteller macht offen, welche Kosten der Rucksack der Allgemeinheit aufbürdet: CO₂, Wasserverbrauch, Mikroplastik aus Kunstfasern und Giftstoffe wie PFAS aus der Imprägnierung. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
  {
    slug: 'verpackung',
    name: 'Verpackung für Unternehmen',
    beschreibung: 'Versandtüten, Polybeutel und anderes Verpackungsmaterial, das Unternehmen einsetzen.',
    icon: 'reisen',
    farbe: 'stahl',
    aktiv: true,
    unterkategorien: [
      {
        slug: 'verpackungsmaterial',
        name: 'Verpackungsmaterial für gewerbliche Zwecke',
        wunsch: {
          text: 'Die nachhaltigste Verpackung ist die, die gar nicht erst anfällt. Wo es nicht ohne geht, wird sie oft benutzt, besteht aus einem einzigen Material und kommt am Ende nachweisbar in einen Kreislauf zurück.',
          schritte: [
            'Das Produkt kommt ohne zusätzliche Hülle oder in einer Verpackung, die mehrfach genutzt wird, zum Beispiel für den Rückversand.',
            'Muss es Einweg sein, besteht die Hülle aus einem einzigen Material: Kunststoff im technischen Kreislauf oder Papier und Fasern im biologischen Kreislauf.',
            'Den Anteil an Recyclingmaterial prüft eine unabhängige Stelle, und die Nummer des Prüfzeugnisses steht auf der Verpackung, damit jeder sie nachprüfen kann.',
            'Der Anbieter sammelt die Hülle ein oder erklärt genau, wohin sie gehört und was daraus wird.',
            'Der Anbieter macht offen, welche Kosten die Verpackung der Allgemeinheit aufbürdet: CO₂ aus Herstellung und Transport sowie Müll und Mikroplastik in der Umwelt. Am besten trägt er diese Kosten selbst.',
          ],
        },
      },
    ],
  },
];

/** Slugs aller Bereiche. Ratgeber ordnen sich über `bereich` einem dieser Bereiche zu. */
export const alltagSlugs = alltagsBereiche.map((b) => b.slug) as [string, ...string[]];

export function alltagName(slug: string): string {
  return findeBereich(slug)?.name ?? slug;
}

export function findeBereich(slug: string) {
  return alltagsBereiche.find((b) => b.slug === slug);
}

export function findeUnterkategorie(bereichSlug: string, slug: string) {
  return findeBereich(bereichSlug)?.unterkategorien.find((u) => u.slug === slug);
}

/** Florians Bewertungskriterien für Kleidung, in seiner Reihenfolge. */
export const kriterienKleidung = [
  { key: 'kreislauf', name: 'Kreislauf (Cradle to Cradle)', frage: 'Kann das Material vollständig zurück in die Natur oder wird es zu neuer Kleidung? Nimmt der Hersteller Altes zurück?' },
  { key: 'reparatur', name: 'Reparatur', frage: 'Nur bei Hosen, Jacken, Taschen und Schuhen: Wie einfach und transparent lässt sich das Produkt reparieren?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Erfährt man, wie das Produkt hergestellt wurde und was später damit passiert?' },
  { key: 'haltbarkeit', name: 'Haltbarkeit', frage: 'Hält das Produkt lange, mindestens ein Jahr in gutem Zustand?' },
  { key: 'klima', name: 'Klima & Umweltkosten', frage: 'Wie viel CO₂ verursacht das Unternehmen, auch bei der Herstellung? Welche weiteren Umweltkosten entstehen, zum Beispiel Wasserverbrauch? Werden Emissionen gesenkt und der Rest wirksam ausgeglichen?' },
  { key: 'siegel', name: 'Siegel', frage: 'Gibt es unabhängige Siegel wie Cradle to Cradle oder Grüner Knopf?' },
  { key: 'versand', name: 'Versand & Verpackung', frage: 'Wie ressourcenschonend ist der Versand?' },
  { key: 'preis', name: 'Preis', frage: 'Höchstens doppelt so teuer wie vergleichbare Ware großer Modeketten? Gibt es ein Abo, bei dem der Hersteller Eigentümer bleibt?' },
  { key: 'aussehen', name: 'Aussehen & Tragegefühl', frage: 'Sieht es modern aus, und wie trägt es sich?' },
] as const;

export type KriteriumKey = (typeof kriterienKleidung)[number]['key'];

/** Reparatur bewertet Florian nur bei hochwertigen Teilen (Jeans und andere Hosen, nicht Sport- und Zuhause-Hosen; Jacken, Rucksäcke und Taschen, Schuhe). */
export const reparaturUnterkategorien = ['jeans', 'hosen', 'jacken', 'taschen', 'schuhe', 'rucksaecke-sporttaschen'];

/**
 * Florians Leder-Check (2026-11-15): Leder ist nur in Ordnung, wenn alle fünf Bedingungen erfüllt sind.
 * Wird auf Produktseiten mit Leder als eigene Checkliste gezeigt (Feld `leder`).
 */
export const lederKriterien = [
  { key: 'chromfrei', name: 'Chromfrei gegerbt', frage: 'Wurde pflanzlich, mit Zeolith oder anders ohne Chrom gegerbt?' },
  { key: 'beschichtung', name: 'Ohne Kunststoffbeschichtung', frage: 'Ist das Leder frei von Kunststoff-Finish?' },
  { key: 'abbautest', name: 'Abbaubarkeit belegt', frage: 'Zeigt ein Test, dass sich das Leder abbaut?' },
  { key: 'ruecknahme', name: 'Rücknahme', frage: 'Nimmt der Hersteller alte Produkte zurück?' },
  { key: 'sohle', name: 'Sohle tauschbar', frage: 'Nur bei Schuhen: Lässt sich die Sohle erneuern?' },
] as const;

export type LederKey = (typeof lederKriterien)[number]['key'];

/** Florians Kriterien für Stehlampen und Leuchten (2026-11-22 und 2026-11-29), in seiner Reihenfolge. */
export const kriterienLicht = [
  { key: 'material', name: 'Material im Kreislauf', frage: 'Bleibt das Material der Stehkonstruktion im technischen Kreislauf? Kein Mischmaterial, das niemand mehr sinnvoll recyceln kann.' },
  { key: 'ersatzteile', name: 'Ersatzteile & Reparatur', frage: 'Gibt es Ersatzteile, damit die Lampe repariert werden kann und lange genutzt wird?' },
  { key: 'ruecknahme', name: 'Rücknahme defekter Teile', frage: 'Hat der Hersteller eine Lösung, damit defekte Teile wieder in den technischen Kreislauf kommen und nicht im Restmüll landen?' },
  { key: 'leuchtmittel', name: 'LED & Leuchtmittel', frage: 'Lässt sich die LED tauschen? Nimmt der Hersteller die alte zurück oder hilft bei der Rückgabe über Lightcycle?' },
  { key: 'strom', name: 'Stromverbrauch', frage: 'Wie viel Licht gibt die Lampe pro Watt, und wie viel braucht sie im Standby?' },
  { key: 'licht', name: 'Licht für den Raum', frage: 'Reicht das Licht, um einen ganzen Raum zu beleuchten?' },
  { key: 'preis', name: 'Preis', frage: 'Wie teuer ist sie im Vergleich zu einer normalen, günstigen Stehlampe?' },
] as const;

/**
 * Kriterien für Möbel (Sofas und Esstische, 2026-12-06). Claude hat sie vorgeschlagen, Florian prüft.
 */
export const kriterienMoebel = [
  { key: 'kreislauf', name: 'Kreislauf & Trennbarkeit', frage: 'Lassen sich alle Teile sortenrein trennen und in einen biologischen oder technischen Kreislauf zurückführen? Erklärt der Hersteller, wie?' },
  { key: 'reparatur', name: 'Reparatur & Ersatzteile', frage: 'Lassen sich Bezug, Polster, Platte oder Gestell einzeln tauschen oder aufarbeiten? Gibt es Ersatzteile?' },
  { key: 'ruecknahme', name: 'Rücknahme', frage: 'Nimmt der Hersteller das Möbel zurück, bereitet es auf und gibt es weiter?' },
  { key: 'schadstoffe', name: 'Schadstoffe', frage: 'Kommt das Möbel ohne Formaldehyd aus Spanplatten, ohne Flammschutzmittel und ohne Lacke aus, die ausgasen?' },
  { key: 'material', name: 'Material & Herkunft', frage: 'Woraus besteht das Möbel, woher kommt das Holz, und wie viel ist Kunststoff oder Schaumstoff?' },
  { key: 'haltbarkeit', name: 'Haltbarkeit & Garantie', frage: 'Wie lange hält das Möbel, und wie lange gibt der Hersteller Garantie?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Welche Schäden an Klima, Wasser, Boden und Gesundheit verursacht das Möbel, ohne dass sie im Preis stecken? Nennt der Hersteller sie, macht er sie wieder gut oder bezahlt er sie? CO₂ rechne ich mit 1.000 € pro Tonne in Euro um.' },
  { key: 'preis', name: 'Preis', frage: 'Wie teuer ist es im Vergleich zu einem normalen Möbel von IKEA?' },
] as const;

/** Unterkategorien im Bereich Wohnen, für die die Möbel-Kriterien gelten. */
export const moebelUnterkategorien = ['sofas', 'esstische'];

/**
 * Kriterien für Zahnbürsten (2026-11-29). Florian hat Claude die Kriterien vorschlagen lassen.
 * `akku` gilt nur für elektrische Zahnbürsten.
 */
export const kriterienZahnbuerste = [
  { key: 'kreislauf', name: 'Kreislauf (Cradle to Cradle)', frage: 'Kommen Griff und Bürstenköpfe in einen biologischen oder technischen Kreislauf? Nimmt der Hersteller alte Köpfe oder Geräte zurück?' },
  { key: 'akku', name: 'Akku & Reparatur', frage: 'Nur bei elektrischen Zahnbürsten: Kannst du den Akku selbst tauschen? Gibt es Ersatzteile?' },
  { key: 'abfall', name: 'Abfall pro Bürstenkopf', frage: 'Wie viel Material wirfst du alle drei Monate weg, und woraus besteht es?' },
  { key: 'haltbarkeit', name: 'Haltbarkeit', frage: 'Wie lange hält der Griff oder das Gerät? Wie lange gibt der Hersteller Garantie?' },
  { key: 'klima', name: 'Klima & Umweltkosten', frage: 'Wie viel CO₂ verursacht das Unternehmen, auch bei der Herstellung? Welche weiteren Umweltkosten entstehen, zum Beispiel Wasserverbrauch?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Erklärt der Hersteller offen, woraus die Zahnbürste besteht, wo sie herkommt und was am Ende mit ihr passiert?' },
  { key: 'verpackung', name: 'Verpackung', frage: 'Kommt die Zahnbürste ohne unnötiges Plastik?' },
  { key: 'preis', name: 'Preis über 5 Jahre', frage: 'Was kosten Gerät und Bürstenköpfe zusammen in fünf Jahren, verglichen mit einer normalen Zahnbürste aus dem Drogeriemarkt?' },
  { key: 'handhabung', name: 'Putzen & Reisen', frage: 'Wie lange hält der Akku? Wie handlich ist die Zahnbürste unterwegs?' },
] as const;

/**
 * Kriterien für Spülmaschinentabs und -pulver (2026-12-13). Claude hat sie vorgeschlagen, Florian prüft.
 * Am wichtigsten sind Florian Spülleistung und Gesundheit (Florian, 2026-12-13).
 */
export const kriterienSpuelmittel = [
  { key: 'spuelleistung', name: 'Spülleistung', frage: 'Wird das Geschirr sauber? Was sagen unabhängige Tests wie die Stiftung Warentest?' },
  { key: 'gesundheit', name: 'Gesundheit', frage: 'Kommt das Mittel ohne Duftstoffe und Enzyme aus, die Allergien auslösen können?' },
  { key: 'gewaesser', name: 'Abbaubarkeit & Gewässer', frage: 'Bauen sich alle Inhaltsstoffe in der Kläranlage ab? Oder enthält es schwer abbaubare Stoffe wie Phosphonate und Polycarboxylate?' },
  { key: 'folie', name: 'Folie & Kunststoff', frage: 'Steckt der Tab in einer Folie? Auch wasserlösliche Folie (PVA) ist Kunststoff, ob sie sich in der Kläranlage ganz abbaut, ist umstritten.' },
  { key: 'verpackung', name: 'Verpackung', frage: 'Ist die Packung aus Altpapier oder aus Plastik?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Wie viel CO₂ und welche weiteren Schäden verursacht der Hersteller? Nennt er sie, senkt er sie, trägt er sie selbst?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Nennt der Hersteller alle Inhaltsstoffe, und stimmen seine Versprechen?' },
  { key: 'preis', name: 'Preis pro Spülgang', frage: 'Was kostet ein Spülgang im Vergleich zu den günstigen Testsiegern für etwa 9 Cent?' },
] as const;

/** Unterkategorien ohne Akku: Dort entfällt das Kriterium „Akku & Reparatur“. */
/** Duftspray und Raumduft im Bad haben eigene Kriterien (kriterienRaumduft). */
export const raumduftUnterkategorien = ['raumspray-bad', 'raumduft-bad'];

export const ohneAkkuUnterkategorien = ['handzahnbuersten'];

/**
 * Kriterien für Kissen (Florian, 2026-12-13). Claude hat sie vorgeschlagen, Florian hat zugestimmt.
 * Am wichtigsten ist die Stütze für den Nacken, danach Komfort, dann möglichst wenig externe Kosten.
 */
export const kriterienKissen = [
  { key: 'stuetze', name: 'Stütze für den Nacken', frage: 'Hat das Kissen eine stützende Form, und lässt sich die Höhe an Schulterbreite und Schlaflage anpassen?' },
  { key: 'komfort', name: 'Liegekomfort', frage: 'Liegt man darauf gemütlich, auch im kalten oder warmen Schlafzimmer?' },
  { key: 'kreislauf', name: 'Kreislauf der Materialien', frage: 'Kommen Kern und Bezug in einen biologischen oder technischen Kreislauf? Oder ist es Schaum aus Erdöl, der am Ende verbrannt wird?' },
  { key: 'ruecknahme', name: 'Rücknahme', frage: 'Nimmt der Hersteller alte Kissen zurück? Gibt es Ersatzbezüge oder einen Ersatzkern?' },
  { key: 'schadstoffe', name: 'Schadstoffe', frage: 'Belegt ein unabhängiges Siegel oder ein Test, dass das Kissen frei von Schadstoffen ist? Gibt es antibakterielle Zusätze?' },
  { key: 'haltbarkeit', name: 'Formstabilität & Haltbarkeit', frage: 'Behält das Kissen seine Form? Wie lange gibt der Hersteller Garantie?' },
  { key: 'klima', name: 'Klima & Umweltkosten', frage: 'Wie viel CO₂ verursacht das Unternehmen, auch bei der Herstellung? Welche weiteren Umweltkosten entstehen, zum Beispiel Wasser, Pestizide oder Entwaldung?' },
  { key: 'preis', name: 'Preis', frage: 'Wie teuer ist es im Vergleich zu einem normalen Nackenstützkissen von IKEA?' },
] as const;

/**
 * Kriterien für Kopfkissen (Florian, 2026-12-13): wie bei Nackenstützkissen, mit denselben Schlüsseln.
 * So kann ein Kissen in beiden Unterkategorien erscheinen (Feld `auchIn`).
 */
export const kriterienKopfkissen = [
  { key: 'stuetze', name: 'Stütze & Höhe', frage: 'Hält das Kissen den Kopf in der richtigen Höhe, und lässt sich die Höhe an Schulterbreite und Schlaflage anpassen?' },
  { key: 'komfort', name: 'Liegekomfort', frage: 'Ist das Kissen kuschelig und gemütlich, auch im kalten oder warmen Schlafzimmer?' },
  { key: 'kreislauf', name: 'Kreislauf der Materialien', frage: 'Kommen Füllung und Bezug in einen biologischen oder technischen Kreislauf? Oder ist es Polyester aus Erdöl, das am Ende verbrannt wird?' },
  { key: 'ruecknahme', name: 'Rücknahme', frage: 'Nimmt der Hersteller alte Kissen zurück? Gibt es Ersatzbezüge oder Füllung zum Nachfüllen?' },
  { key: 'schadstoffe', name: 'Schadstoffe', frage: 'Belegt ein unabhängiges Siegel oder ein Test, dass das Kissen frei von Schadstoffen ist? Gibt es antibakterielle Zusätze?' },
  { key: 'haltbarkeit', name: 'Formstabilität & Haltbarkeit', frage: 'Bleibt das Kissen locker, auch nach dem Waschen? Lässt sich der Bezug waschen? Wie lange gibt der Hersteller Garantie?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Welche Schäden an Klima, Wasser, Boden und Gesundheit verursacht das Kissen, ohne dass sie im Preis stecken? Nennt der Hersteller sie, macht er sie wieder gut oder bezahlt er sie?' },
  { key: 'preis', name: 'Preis', frage: 'Wie teuer ist es im Vergleich zu einem normalen Kopfkissen von IKEA?' },
] as const;

/**
 * Kriterien für Kissenbezüge (Florian, 2026-12-13): angelehnt an die Kriterien für Kleidung.
 * „Hautgefühl“ ist dazugekommen, weil ein Bezug vor allem gemütlich sein soll.
 */
export const kriterienBezug = [
  { key: 'kreislauf', name: 'Kreislauf (Cradle to Cradle)', frage: 'Kann der Stoff vollständig zurück in die Natur oder wird er zu neuem Stoff? Nimmt der Hersteller alte Bezüge zurück?' },
  { key: 'schadstoffe', name: 'Schadstoffe', frage: 'Belegt ein unabhängiges Siegel, dass der Bezug frei von Schadstoffen ist, auch bei Farbe und Ausrüstung?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Erfährt man, woraus der Bezug besteht, wo er gewebt und genäht wurde und was später damit passiert?' },
  { key: 'haltbarkeit', name: 'Haltbarkeit & Pflege', frage: 'Hält der Bezug viele Wäschen aus? Darf er bei 60 °C gewaschen werden?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Welche Schäden an Klima, Wasser, Boden und Gesundheit verursacht der Bezug, ohne dass sie im Preis stecken? Nennt der Hersteller sie, macht er sie wieder gut oder bezahlt er sie?' },
  { key: 'siegel', name: 'Siegel', frage: 'Gibt es unabhängige Siegel wie Cradle to Cradle, GOTS oder IVN Best?' },
  { key: 'preis', name: 'Preis', frage: 'Wie teuer ist er im Vergleich zu einem normalen Kissenbezug von IKEA?' },
  { key: 'gefuehl', name: 'Hautgefühl', frage: 'Wie fühlt sich der Bezug an: kuschelig, kühl, glatt oder rau?' },
] as const;

/**
 * Kriterien für Waschmaschinen (2026-12-13). Claude hat sie vorgeschlagen, Florian hat zugestimmt.
 * Florian (2026-12-13): Bei Haushaltsgeräten zählt vor allem, wie gut sie ihren Job machen und entlasten,
 * wie lange sie halten und ob es bei einem Defekt eine gute Lösung gibt. Ideal: Hersteller bleibt Eigentümer.
 */
export const kriterienWaschmaschine = [
  { key: 'funktion', name: 'Waschleistung & Entlastung', frage: 'Wäscht die Maschine sauber, und wie sehr nimmt sie dir Arbeit ab, zum Beispiel mit automatischer Dosierung oder einem Service, der sich um alles kümmert?' },
  { key: 'eigentum', name: 'Eigentum & Rücknahme', frage: 'Bleibt die Maschine Eigentum des Herstellers? Holt er sie zurück, bereitet sie auf und gibt sie weiter?' },
  { key: 'haltbarkeit', name: 'Haltbarkeit', frage: 'Wie lange hält die Maschine? Gibt es einen unabhängigen Dauertest oder eine lange Garantie?' },
  { key: 'reparatur', name: 'Reparatur & Ersatzteile', frage: 'Findet sich bei einem Defekt eine gute Lösung, auch durch einen Handwerker für Haushaltsgeräte? Wie lange gibt es Ersatzteile, was kosten sie, und gibt es Reparaturanleitungen?' },
  { key: 'verbrauch', name: 'Strom & Wasser', frage: 'Wie viel Strom und Wasser braucht die Maschine, und wer bezahlt sie?' },
  { key: 'klima', name: 'Klima & Umweltkosten', frage: 'Wie viel CO₂ verursacht das Unternehmen, auch bei der Herstellung? Welche weiteren Umweltkosten entstehen, zum Beispiel Wasser, Elektroschrott oder Mikroplastik aus der Wäsche?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Erklärt der Anbieter offen, was mit der Maschine nach der Nutzung passiert und wie er repariert?' },
  { key: 'preis', name: 'Preis pro Nutzungsjahr', frage: 'Was kostet die Maschine pro Jahr Nutzung, verglichen mit einer günstigen Maschine aus dem Elektromarkt?' },
] as const;

/**
 * Kriterien für Rasenmäher und Mähroboter (Florian, 2026-12-13), nach seiner Regel für Haushaltsgeräte:
 * Am wichtigsten sind, wie gut das Gerät seinen Job macht und entlastet, wie lange es hält
 * und ob es sich gut reparieren lässt (z. B. vom Fachhändler). Claude hat die Liste vorgeschlagen.
 */
export const kriterienRasen = [
  { key: 'funktion', name: 'Mähleistung & Entlastung', frage: 'Mäht das Gerät den Rasen sauber? Nimmt es dir die Arbeit ab, und was bleibt trotzdem an dir hängen, zum Beispiel Aufsammeln oder der Rand?' },
  { key: 'aufwand', name: 'Einrichtung & Betreuung', frage: 'Wie viel Arbeit machen Einrichten, Wartung und Winterlager? Übernimmt das jemand für dich?' },
  { key: 'haltbarkeit', name: 'Haltbarkeit', frage: 'Wie lange hält das Gerät? Gibt es Garantie oder einen unabhängigen Dauertest?' },
  { key: 'reparatur', name: 'Reparatur & Ersatzteile', frage: 'Lässt sich das Gerät gut reparieren, zum Beispiel vom Fachhändler oder einer Werkstatt? Wie lange gibt es Ersatzteile?' },
  { key: 'eigentum', name: 'Eigentum & Rücknahme', frage: 'Bleibt das Gerät Eigentum des Anbieters? Nimmt der Hersteller es zurück, bereitet es auf und gibt es weiter?' },
  { key: 'tiere', name: 'Tiere, Lärm & Abgase', frage: 'Schützt das Gerät Igel und andere Tiere, belegt durch einen unabhängigen Test? Wie laut ist es, und stößt es Abgase aus?' },
  { key: 'verbrauch', name: 'Strom, Akku & Kraftstoff', frage: 'Was verbraucht das Gerät, und wer bezahlt es? Wie belastend ist der Akku?' },
  { key: 'klima', name: 'Klima & Umweltkosten', frage: 'Wie viel CO₂ verursacht das Unternehmen, auch bei der Herstellung? Welche weiteren Umweltkosten entstehen, zum Beispiel für Akku-Rohstoffe? Nennt der Hersteller sie und trägt er sie selbst?' },
  { key: 'preis', name: 'Preis pro Nutzungsjahr', frage: 'Was kostet das Gerät pro Jahr Nutzung, verglichen mit einem günstigen Mäher aus dem Baumarkt?' },
] as const;

/**
 * Kriterien für Besteck (2026-12-13). Claude hat sie vorgeschlagen.
 * Florian: Wichtig sind Haltbarkeit, Aussehen, Preis und Funktion, und es muss für Verbraucher einfach sein.
 */
export const kriterienBesteck = [
  { key: 'funktion', name: 'Funktion', frage: 'Schneiden die Messer, liegt das Besteck gut in der Hand, und ist es spülmaschinenfest?' },
  { key: 'haltbarkeit', name: 'Haltbarkeit', frage: 'Hält das Besteck ein Leben lang? Gibt es Garantie oder Nachkauf einzelner Teile?' },
  { key: 'aussehen', name: 'Aussehen', frage: 'Gefällt das Design auch in zehn Jahren noch? Das ist der häufigste Grund, Besteck auszutauschen.' },
  { key: 'preis', name: 'Preis', frage: 'Was kostet ein Gedeck (Messer, Gabel, Löffel, Teelöffel) im Vergleich zu IKEA?' },
  { key: 'gesundheit', name: 'Gesundheit', frage: 'Enthält der Stahl Nickel? Gibt es eine Beschichtung, die sich ablösen kann?' },
  { key: 'kreislauf', name: 'Kreislauf & Rücknahme', frage: 'Nimmt der Hersteller Besteck zurück, bereitet es auf und verkauft es als „refurbished“? Kommt das Material in einen Kreislauf?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Wie viel CO₂ steckt im Besteck, zum Beispiel durch den Anteil an Schrott im Stahl? Welche weiteren Kosten trägt die Allgemeinheit? Nennt der Hersteller sie, senkt er sie, trägt er sie selbst?' },
] as const;

/**
 * Kriterien für Verpackungsmaterial (2026-12-19). Claude hat sie vorgeschlagen, Florian prüft.
 * Rangfolge wie bei Ratgebern: erst Wiederverwendung, dann Kreislauf, dann Material und Beleg.
 */
export const kriterienVerpackung = [
  { key: 'wiederverwendung', name: 'Wiederverwendung', frage: 'Kann die Verpackung mehrfach genutzt werden, zum Beispiel für den Rückversand? Oder ist sie Einweg?' },
  { key: 'kreislauf', name: 'Kreislauf & Entsorgung', frage: 'Besteht sie aus einem einzigen Material? Sammelt der Anbieter sie ein, oder sagt er genau, wohin sie gehört und was daraus wird?' },
  { key: 'material', name: 'Recyclingmaterial & Beleg', frage: 'Wie hoch ist der Anteil an Recyclingmaterial, und belegt eine unabhängige Stelle ihn mit einer Nummer, die man nachprüfen kann?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Passen die Aussagen auf der Verpackung zu den Angaben des Unternehmens? Erklärt es offen, was es getan hat und was nicht?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Welche CO₂-Emissionen und weiteren Kosten verursacht die Verpackung, ohne dass sie im Preis stecken? Nennt das Unternehmen sie und trägt es sie selbst?' },
] as const;

/**
 * Kriterien für Duftspray und Raumduft im Bad (2026-12-19). Claude hat sie vorgeschlagen, Florian prüft.
 * Am wichtigsten ist die Gesundheit (Allergene, Raumluft), danach, ob der Geruch wirklich verschwindet.
 */
export const kriterienRaumduft = [
  { key: 'gesundheit', name: 'Gesundheit & Raumluft', frage: 'Enthält das Produkt Duftstoffe, die Allergien auslösen können, oder Treibgase? Belastet es die Raumluft?' },
  { key: 'wirkung', name: 'Wirkung gegen Geruch', frage: 'Beseitigt es den Geruch wirklich, oder überdeckt es ihn nur mit Duft?' },
  { key: 'umwelt', name: 'Umwelt & Verpackung', frage: 'Aerosoldose, Einwegkartusche, Strom oder Batterien? Oder nachfüllbar und langlebig?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Wie viel CO₂ und welche weiteren Schäden verursacht der Hersteller? Nennt er sie, senkt er sie, trägt er sie selbst?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Nennt der Hersteller alle Inhaltsstoffe, und stimmen seine Versprechen („natürlich“, „Bio“, „dauerhaft“)?' },
  { key: 'preis', name: 'Preis', frage: 'Was kostet das Produkt pro Monat Nutzung im Vergleich zu Lüften und Reinigen, das fast nichts kostet?' },
] as const;

/**
 * Kriterien für Waschmittel (2026-12-19). Claude hat sie vorgeschlagen, Florian prüft.
 * Wie bei Spülmitteln: Reinigungsleistung und Gesundheit zuerst.
 */
export const kriterienWaschmittel = [
  { key: 'waschleistung', name: 'Waschleistung', frage: 'Wird die Wäsche sauber? Was sagen unabhängige Tests wie Öko-Test und Stiftung Warentest?' },
  { key: 'gesundheit', name: 'Gesundheit', frage: 'Kommt das Waschmittel ohne Duftstoffe und Enzyme aus, die Allergien auslösen können?' },
  { key: 'gewaesser', name: 'Abbaubarkeit & Gewässer', frage: 'Bauen sich alle Inhaltsstoffe ab? Oder enthält es Phosphonate, optische Aufheller, synthetische Polymere (flüssiges Mikroplastik) oder schwer abbaubare Tenside?' },
  { key: 'verpackung', name: 'Verpackung', frage: 'Ist die Packung aus Altpapier oder aus Plastik? Kann man nachfüllen?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Wie viel CO₂ und welche weiteren Schäden verursacht der Hersteller? Nennt er sie, senkt er sie, trägt er sie selbst?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Nennt der Hersteller alle Inhaltsstoffe, und stimmen seine Versprechen?' },
  { key: 'preis', name: 'Preis pro Waschgang', frage: 'Was kostet ein Waschgang im Vergleich zu den günstigen Marken für etwa 16 Cent (Öko-Test 03/2026)?' },
] as const;

/**
 * Kriterien für Handspülmittel (2026-12-19). Claude hat sie vorgeschlagen, Florian prüft.
 */
export const kriterienHandspuelmittel = [
  { key: 'spuelleistung', name: 'Spülleistung', frage: 'Löst es Fett zuverlässig? Was sagen unabhängige Tests wie Öko-Test?' },
  { key: 'gesundheit', name: 'Gesundheit', frage: 'Kommt das Mittel ohne Duftstoffe und Konservierungsstoffe aus, die Allergien auslösen können?' },
  { key: 'gewaesser', name: 'Abbaubarkeit & Gewässer', frage: 'Bauen sich die Tenside auch ohne Sauerstoff ab? Gibt es Hinweise auf Stoffe, die Wasserorganismen schaden?' },
  { key: 'verpackung', name: 'Verpackung', frage: 'Ist die Flasche aus Altplastik und nachfüllbar? Oder gibt es Pulver und Nachfüllpacks?' },
  { key: 'klima', name: 'Klima & externe Kosten', frage: 'Wie viel CO₂ und welche weiteren Schäden verursacht der Hersteller? Nennt er sie, senkt er sie, trägt er sie selbst?' },
  { key: 'transparenz', name: 'Transparenz', frage: 'Nennt der Hersteller alle Inhaltsstoffe, und stimmen seine Versprechen („natürlich“, „schont die Umwelt“)?' },
  { key: 'preis', name: 'Preis pro 100 ml', frage: 'Was kostet das Mittel im Vergleich zu den günstigen Testsiegern für etwa 25 Cent pro 100 ml (Öko-Test 04/2026)?' },
] as const;

/** Die Kriterien eines Bereichs (alle, ohne Ausnahmen für Unterkategorien). */
export function kriterienBereich(bereich: string) {
  // Rucksäcke bewertet Florian wie Kleidung (2026-11-29).
  if (bereich === 'kleidung' || bereich === 'freizeit-reisen') return kriterienKleidung;
  if (bereich === 'wohnen') return kriterienLicht;
  if (bereich === 'bad-koerperpflege') return kriterienZahnbuerste;
  if (bereich === 'haushalt-putzen') return kriterienSpuelmittel;
  if (bereich === 'schlafen') return kriterienKissen;
  if (bereich === 'haushaltsgeraete') return kriterienWaschmaschine;
  if (bereich === 'garten') return kriterienRasen;
  if (bereich === 'kueche') return kriterienBesteck;
  if (bereich === 'verpackung') return kriterienVerpackung;
  return [];
}

/** Die Kriterien, die für eine Unterkategorie gelten. */
export function kriterienFuer(bereich: string, unterkategorie: string): readonly { key: string; name: string; frage: string }[] {
  if (bereich === 'kleidung' || bereich === 'freizeit-reisen') {
    return kriterienKleidung.filter((k) => k.key !== 'reparatur' || reparaturUnterkategorien.includes(unterkategorie));
  }
  if (bereich === 'wohnen' && moebelUnterkategorien.includes(unterkategorie)) return kriterienMoebel;
  if (bereich === 'bad-koerperpflege' && raumduftUnterkategorien.includes(unterkategorie)) return kriterienRaumduft;
  if (bereich === 'haushalt-putzen' && unterkategorie === 'waschmittel') return kriterienWaschmittel;
  if (bereich === 'haushalt-putzen' && unterkategorie === 'handspuelmittel') return kriterienHandspuelmittel;
  if (bereich === 'bad-koerperpflege') {
    return kriterienZahnbuerste.filter((k) => k.key !== 'akku' || !ohneAkkuUnterkategorien.includes(unterkategorie));
  }
  if (bereich === 'schlafen' && unterkategorie === 'kopfkissen') return kriterienKopfkissen;
  if (bereich === 'schlafen' && unterkategorie === 'kissenbezuege') return kriterienBezug;
  return kriterienBereich(bereich);
}

export type Status = 'gut' | 'teilweise' | 'fehlt' | 'offen';

export const statusLabel: Record<Status, string> = {
  gut: 'Erfüllt',
  teilweise: 'Teilweise',
  fehlt: 'Fehlt',
  offen: 'Offen',
};

/** Zählt, wie viele Kriterien eines Produkts welchen Status haben. */
export function zaehleStatus(kriterien: Record<string, { status: Status } | undefined>) {
  const zahl: Record<Status, number> = { gut: 0, teilweise: 0, fehlt: 0, offen: 0 };
  for (const k of Object.values(kriterien)) if (k) zahl[k.status] += 1;
  return zahl;
}
