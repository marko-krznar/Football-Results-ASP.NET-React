export interface RuleLink {
	label: string;
	url: string;
}

export interface RuleItem {
	text: string;
	link?: RuleLink;
	subItems?: string[];
}

export interface RuleSection {
	title: string;
	items: RuleItem[];
}

export interface RuleAnnex {
	date: string;
	title?: string;
	items: string[];
}

export const LEAGUE_RULE_SECTIONS: RuleSection[] = [
	{
		title: "Ekipe i draft",
		items: [
			{ text: "U ligi sudjeluju dvije ekipe - CRNI i BILI." },
			{
				text: "Draft se odrađuje minimalno 1h prije održavanja prve utakmice u sezoni, i to u sustavu A BB AA BB … dok se ne iscrpi cijeli bazen igrača za draftanje.",
			},
		],
	},
	{
		title: "Bodovanje i setovi",
		items: [
			{ text: "Liga se boduje sustavom setova." },
			{ text: "Svaki set se igra do 6 golova, s tim da mora biti dva gola razlike (bez tie-breaka)." },
			{
				text: "Svaki termin se igra do maksimalno 3 seta.",
				subItems: [
					"Svaki set nakon ukupno 3. se ne računa u ukupni rezultat lige.",
					"Ako je 2-1 rezultat u setovima, daljnji setovi se ne računaju.",
				],
			},
			{ text: "U slučaju da se termin završi prije završetka bar jednog seta, piše se rezultat 0-0." },
		],
	},
	{
		title: "Vrijeme i kašnjenja",
		items: [
			{
				text: "Svaki termin počinje u točno dogovoreno vrijeme i traje 1h (60min) — npr. termin dogovoren u 19h traje od 19h - 20h.",
			},
			{
				text: "Ukoliko ekipa nema dovoljno igrača za početak termina, svakih 5min kašnjenja se kažnjava sa setom za protivničku ekipu.",
			},
			{
				text: "Nakon 15min se termin boduje sa 3-0 u korist ekipe koja se pojavila pravovremeno i u dovoljnom broju.",
			},
			{
				text: "U slučaju da obje ekipe kasne, vrijeme za kašnjenje se produžuje do trenutka kad jedna ekipa ima bar 4 igrača.",
			},
			{
				text: "Unatoč tome, termin traje do 20h, nema produživanja termina zbog kašnjenja. Svi daljnji setovi se ne računaju u ukupni rezultat lige.",
			},
			{
				text: "Iznimne situacije se opraštaju (prometna nesreća gdje ste izravni sudionik i sl.) uz službenu ispričnicu.",
			},
			{
				text: "Prometna gužva, sjedio sam na parkingu, nema mjesta za parking - nisu iznimke, i traži se odgovornost članova lige da krenu na vrijeme na termin.",
			},
		],
	},
	{
		title: "Prijave i broj igrača",
		items: [
			{
				text: "Prijave za termin počinju 48h prije dogovorenog vremena termina (za termin u ponedjeljak u 19h, skupljanje počinje u subotu u 19h).",
			},
			{
				text: "Prijava minimalnog broja igrača je dozvoljena 3h do početka termina zbog pravovremenog otkazivanja istog. Prijava svakog sljedećeg igrača je dozvoljena do samog početka termina.",
			},
			{ text: "Termin ne može početi u slučaju da je manje od 4 igrača jedne ekipe u terenu." },
			{
				text: "U slučaju ozljede igrača tijekom termina, a ekipa time ostaje s manje od 4 igrača, dotadašnji rezultat se računa u ukupni rezultat lige (ukoliko je završen bar 1 set), a daljnji setovi se ne računaju u ukupni rezultat lige.",
			},
			{ text: "Svaka ekipa može imati beskonačan broj zamjena i prijavljenih igrača." },
			{
				text: "U slučaju da se ekipa ne može skupiti iz draftanih igrača, moguće je pozvati bilo koja pojačanja sa strane, i termin se broji dok god je bar 4 igrača iz draftane ekipe.",
			},
			{
				text: "U slučaju da je manje od 4 igrača jedne ekipe prijavljeno na termin, termin se boduje sa 3-0 u korist suparničke ekipe - uz iznimku da se prva takva situacija oprašta. Termin se održava u revijalnom tonu, bez računanja rezultata u ukupan rezultat lige.",
			},
		],
	},
	{
		title: "Futsal pravila",
		items: [
			{ text: "Termin se igra po službenim futsal pravilima." },
			{ text: "Golman smije imati loptu u rukama ili nogama maksimalno 4 sekunde dok je na svojoj polovici." },
			{
				text: "Golman smije biti u posjedu lopte samo jednom na svojoj polovici uz poništavanje u slučaju da protivnički igrač dira loptu.",
			},
			{ text: "Golman ne može zabiti gol rukom ako lopta ne dira niti jednog igrača prije ulaska u gol." },
			{ text: "Nema akumuliranih prekršaja." },
			{ text: "Penali se ne izvode." },
			{
				text: "U slučaju postignutog pogotka, ekipa koja je primila gol je dužna sačekati da se protivnički igrači vrate na svoju polovicu i zauzmu pozicije u razumnom vremenu (max 10 sekundi).",
			},
			{
				text: "Za sve što nije riješeno ovim propozicijama, pokriveno je službenim FIFA pravilnikom.",
				link: {
					label: "FIFA Futsal Laws of the Game (PDF)",
					url: "https://digitalhub.fifa.com/m/2db4520788a5dd8/original/Futsal-Laws-of-the-Game-2022-2023-EN.pdf",
				},
			},
		],
	},
	{
		title: "Oprema i financiranje",
		items: [
			{
				text: "Službena lopta lige je Joma TOP 5.",
				link: {
					label: "Joma TOP 5",
					url: "https://www.joma-sport.com/blog/en/top-5-will-be-the-official-joma-ball-for-the-spanish-primera-rfef-indoor-football-leuague/",
				},
			},
			{
				text: "U slučaju da lopta nije u radnom stanju, privremeno rješenje je posuđivanje lopte s termina, a trajno kupnja nove lopte iz zajedničkog fonda (dogovorena glasovima sudionika lige).",
			},
			{
				text: "Financiranje lige se vrši Predsjedniku i Blagajniku lige - gospodinu Vinku Kolobari nakon prvog termina u mjesecu. Predsjednik će službenim kanalima objaviti potreban iznos za uplatu za taj mjesec.",
			},
			{
				text: "Igrači koji misle da neće igrati više od 33% termina taj mjesec nisu dužni sudjelovati u financiranju za taj mjesec.",
			},
			{
				text: "Sav novac koji ostane višak za određeni mjesec će biti prebačen u sljedeći mjesec ili potrošen u nabavu nove službene lopte lige.",
			},
		],
	},
	{
		title: "Disciplina i ponašanje",
		items: [
			{ text: "Sva druga pravila su pokrivena službenim futsal FIFA pravilnikom i zdravim razumom." },
			{
				text: "Nesportsko ponašanje tijekom utakmice ili iskorištavanje pravila koja su labavije definirana se kažnjava opomenom, objavom na stupu srama, te svaki sljedeći istup će biti kažnjen suspenzijama.",
			},
			{ text: "U odluci što je nesportsko ponašanje sudjeluju kapetani ekipa za tu sezonu." },
		],
	},
];

export const LEAGUE_RULE_ANNEXES: RuleAnnex[] = [
	{
		date: "09.05.2024.",
		items: [
			"Večeru plaćaju svi članovi gubitničke ekipe, bez obzira tko dođe na večeru. Pobjednička ekipa ne sudjeluje u financiranju večere.",
		],
	},
	{
		date: "09.05.2024.",
		title: "Lex Grubeša",
		items: ["Ekipa može imati samo jednog vanjskog igrača, i to samo u slučaju ako se prijave 4 igrača iz ekipe."],
	},
	{
		date: "25.03.2025.",
		title: "Lex Vučković",
		items: [
			"U slučaju očitog prekršaja unutar kaznenog prostora, PENALI SE PUCAJU. Očit prekršaj uključuje i neprirodan položaj ruke. Uz to se također potiče izvođenje slobodnjaka.",
		],
	},
	{
		date: "01.06.2026.",
		items: [
			"Ako jedna ekipa nema 5 igrača, termin se boduje 3-0 u korist protivničke ekipe (osim u slučaju da je to prvi izostanak) - ovime se sprječava igranje termina s igračem manje u bilo kojem slučaju i nezanimljivost termina.",
			"Ako ekipa nema 5 prijavljenih igrača 3h do početka termina, termin se odigrava u revijalnom tonu i boduje sa 3-0 u korist protivničke ekipe.",
		],
	},
];
