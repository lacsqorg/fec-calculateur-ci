/*Code JS pour le formattage du formulaire et pour le calcul. Requiert
	Requiert Jquery  >= 1.10*
	Tout le code de ce fichier est sous license GPL v3.
	http://www.gnu.org/copyleft/gpl.html
	©Guillaume Loignon & Yves-André Bergeron, 2014-2021
	
	29 mars 2016: 
		- Dev ajusté pour la nouvelle convention. Manque plus que les liens.
	
	31 mai 2018:
		- Élimination des "extras", mais ajouts de tous les paramètres du calcul en option.
		
		
	*/
	
	//À animer, un jour, for great justice. --> 15 février 2016 : Toujours pas animé....
//Fonction pour le formattage automatique du form en fonction des données entrées et des évènements sur la page.
function montre(elem) {
	elem.style.display = "block";
}

function couvre(elem){
	elem.style.display= "none";
}

/*Debut fonctions pour formatForm*/	
function formatCours(elem){
	//On fait du nb de cours, on augmente le nb de div en fonction...
	//console.log(elem);
		var zeNbCours = elem.value;
		//console.log(zeNbCours);
		//console.log(this);
		//Si on revient de zeNbCours à 0.
		if(zeNbCours >=1 ){
			var elemCours = elem.closest(".uneSession").querySelector(".listeCours");
			montre(elemCours);
		}
		//D'abord un count des éléments cours dans la session.
		var zeCompteDivCours = elem.closest(".uneSession").querySelectorAll(".unCours").length;
		//console.log(zeCompteDivCours);
		//On compte compare le nb d'element au nb de cours différent.
		var zeCoursDiv;
		if(zeNbCours > zeCompteDivCours && (zeNbCours < 7)){
			//console.log("Right here!");
			
			//Il faut looper uniquement le nombre de fois nécessaires.
			zeNbCoursNew = zeNbCours -zeCompteDivCours;
			//on append le nb de CoursDiv nécessaires. Si < 1, on fout rien.
				for (var zeI = 0; zeI < zeNbCoursNew; zeI++){
				zeCoursDiv = elem.closest(".uneSession").querySelectorAll('.unCours')[0].cloneNode(true);
				elem.closest(".uneSession").querySelector(".listeCours").appendChild(zeCoursDiv);
			};
		}
		else if (zeNbCours < zeCompteDivCours && zeNbCours > 0){
			//Compte pour la loop de destruction, lorqu'il y a moins de cours que de div .unCours sur la page.
			zeNbCoursDel = zeCompteDivCours - zeNbCours;
				for (var zeI = 0; zeI < zeNbCoursDel; zeI++){
					//*****À refaire ***///
					var listeAllLiCours = elem.closest('.uneSession').querySelector('.listeCours').querySelectorAll('.unCours');
					zeCoursDiv = listeAllLiCours[listeAllLiCours.length -1];
					zeCoursDiv.parentNode.removeChild(zeCoursDiv);
			}
		}
		else if (zeNbCours <=0){
			//On cache le div (il faut le garder pour un nouveau calcul. ***À FAIRE: Mettre un div "template" dans un div dump à la fin, comme lorsqu'on utilise des données JSON et un div cloné.***
			var elemCours = elem.closest('.uneSession').querySelector('.listeCours');
			couvre(elemCours);
			//Valeurs à vide pour ne pas déranger le calcul
			var tousLesInputs = elem.closest('.uneSession').querySelector('.listeCours').querySelectorAll('.champ-mini');
			tousLesInputs.forEach(function(zeElem, zeIndex){
				zeElem.value = '';
			});
			
		}
		else if (zeNbCours>=7)//Ça serait exagéré... mais on fait juste rien maintenant.
		{
			//alert(zeNbCours+' cours différents? Il ne faudrait pas exagérer...');
		}
		else {
		//console.log('Cours: Nothing is true, everything is permitted.');//Ça n'arrive jamais.
		}
		triggerCalcul();
}

//Version stages.
function formatStages(elem){
	var zeNbStages = elem.value;
		//Mettons qu'on revient d'un hidden sur les stages.
		if(zeNbStages >= 1){
			var listeStages = elem.closest('.uneSession').querySelector('.listeStage');
			montre(listeStages);
		}
		//D'abord un count des élément dans le truc.
		var zeCompteDivStages = elem.closest('.uneSession').querySelectorAll('.unStage').length;
		//On compte compare le nb d'element au nb de stages différent.
		var zeStageDiv;
		if(zeNbStages > zeCompteDivStages && (zeNbStages < 7)){
			//Il faut looper uniquement le nombre de fois nécessaires.
			zeNbStagesNew = zeNbStages -zeCompteDivStages;
			//on append le nb de CoursDiv nécessaires. Si < 1, on fout rien.
				for (var zeI = 0; zeI < zeNbStagesNew; zeI++){
				zeStageDiv = elem.closest('.uneSession').querySelector('.unStage').cloneNode(true);
				//console.log(zeCoursDiv);
				elem.closest('.uneSession').querySelector('.listeStage').appendChild(zeStageDiv);
			};
		}
		else if (zeNbStages < zeCompteDivStages && zeNbStages > 0){
			//Compte pour la loop de destruction.
			zeNbStagesDel = zeCompteDivStages - zeNbStages;
				for (var zeI = 0; zeI < zeNbStagesDel; zeI++){
					var listeStagesDiv = elem.closest('.uneSession').querySelectorAll('.unStage');
					zeStageDiv = listeStagesDiv[listeStagesDiv.length -1];
					zeStageDiv.parentNode.removeChild(zeStageDiv);
			}
		}
		//Stages à 0, cache la liste, et on set à 0 pour être sûr que ça dérange pas le calcul.
		else if (zeNbStages <=0){
			var listeStages = elem.closest('.uneSession').querySelector('.listeStage');
			couvre(listeStages);
			
			var tousLesInputs = elem.closest('.uneSession').querySelector('.listeStage').querySelectorAll('.champ-mini');
			tousLesInputs.forEach(function(elemStage){
				elemStage.value = '';
			});
		}
		else if(zeNbStages > 7){ // on fait jsute rien.
			//alert(zeNbStages + ' stages différents? Il ne faudrait pas exagérer.');
		}
	triggerCalcul();
}
//Version "short hand" pour ajouter des évènement à des éléments, tant que c'est la même fonction.
function selectorEvents(listSelectors, listEvents, fonction){
	var arraySelector = listSelectors.split(",");
	for(var i = 0; i < arraySelector.length; i++){
		arraySelector[i] = arraySelector[i].trim();
	}
	//console.log(arraySelector);
	var arrayEvent = listEvents.split(" ");
	//console.log(arrayEvent);
	
	arrayEvent.forEach(function(event){
		arraySelector.forEach(function(element,index,array){
			//console.log(element.substring(1))
			document.querySelector('body').addEventListener(event, function(e){
				if (element.substring(0,1) === "." ){
					if(e.target.classList.contains(element.substring(1)) ||
					e.target.parentNode.classList.contains(element.substring(1))){
						if(event === 'click'){
								e.preventDefault();
						}
						//console.log(e.target);
						fonction(e.target);
					}
				}
			},true);
		});
	});
}

function ajoutExtra(elem){
	//ça nous prend une variable pour recevoir l'objet à modifier, c'est plus lisible.
	var laChose;
	laChose = elem.closest('.listeCours').querySelectorAll('.extraLabel');
	laChose.forEach(montre);

	laChose = elem.closest('.listeCours').querySelectorAll('.extra');
	laChose.forEach(function(element){
			element.setAttribute('style','display : inline-block;');
	});
	
	laChose = elem.closest('.listeCours').querySelector('.ajoutExtra');
	couvre(laChose);
	
	laChose = elem.closest('.listeCours').querySelector('.killExtra');
	montre(laChose);
	laChose.setAttribute('style','display : inline-block;');

	triggerCalcul();
}


function killExtra(elem){
	var laChose;
	laChose = elem.closest('.listeCours').querySelectorAll('.extraLabel');
	laChose.forEach(couvre);

	laChose = elem.closest('.listeCours').querySelectorAll('.extra');
	laChose.forEach(couvre);
	
	laChose = elem.closest('.listeCours').querySelector('.ajoutExtra');
	montre(laChose);
	laChose.setAttribute('style', 'display: inline-block;');
	
	couvre(elem.closest('.listeCours').querySelector('.killExtra'));
	
	triggerCalcul();
}

function ajouteSemaines(elem){
	var nbLi = document.getElementById("lesRemplacements").querySelectorAll(".uneSession").length;
	if (nbLi > 15){
		alert("Plus que 15 remplacement à la CI dans une session? Ce n'est pas possible.");
		return 0;
	}
	//On clone parce que le set suivant va probablement ressembler au dernier.
	var zeClone = document.querySelector(".uneSession:last-child").cloneNode(true);
	//On peut maintenant ajotuer l'élément à la fin.
	//Il faut ajouter un lien de destruction s'il n'existe qu'une session.
	if (nbLi === 1){
		var a = document.createElement("a");
		var text = document.createTextNode("x");
		a.appendChild(text);
		a.href = "#";
		a.classList.add('detruitSemaine');
		a.setAttribute('onclick',"return false;");
		//ça nous prend ça avant le titre.
		var leH2 = zeClone.querySelector('h2');
		zeClone.insertBefore(a,leH2);
	}
	document.getElementById('lesRemplacements').appendChild(zeClone);
	zeClone.querySelector('.inputNbSemaines').focus();
	
	triggerCalcul();
}

function detruitSemaines(elem){
	// Si jamais le bouton s'est glissé au premier...
	var nbLi = document.getElementById("lesRemplacements").querySelectorAll(".uneSession").length;
	if (nbLi === 1) {
		alert("Erreur dans la configuration... Détruitre cette section empêcherait le calcul");
		return 0;
	}
	//On peut détruire la patente.
	var semainesEnTrop = elem.closest(".uneSession");
	semainesEnTrop.parentNode.removeChild(semainesEnTrop);
	
	triggerCalcul();
}
function formatForm(){
	//Pour les cours
	selectorEvents(".inputNbCours","change keyup blur",formatCours);	
	//Pour les stages
	selectorEvents(".inputNbStages","change keyup blur", formatStages);
	//Faire apparaître les paramètres "extra"
	selectorEvents(".ajoutExtra","click", ajoutExtra);
	//Faire disparaître les extras.
	selectorEvents(".killExtra", "click", killExtra);
	
	//Ajouter des semaines
	selectorEvents('.plusSemaine', 'click', ajouteSemaines);

	//enlever es semaines.
	selectorEvents(".detruitSemaine", 'click', detruitSemaines);
	
}


function calculeMaCI(){//
	const listSelectors = ".inputNbCours, .inputNbSemaines, .nbEtudiants, .nomCours, .nbHeures, .inputLibe, .nbGroupes, .nbNejK, .nbEtudiantsStage, .propStage, .inputNbStages, .cptPrep, .cptPrest, .cptNES, .cptPES, .stgSoins";
	const listeEvents = "keyup blur change";
	selectorEvents(listSelectors, listeEvents, triggerCalcul);
}

function triggerCalcul(){
	var zeArrayCI = [];	//Un array avec chacune des "sessions"
		document.querySelectorAll('.uneSession').forEach(function(zeElement,zeIndex){
			prepDonnées(zeIndex,zeElement,zeArrayCI);
		});
		zeArrayCI = calculateur(zeArrayCI); //On fait le calcul.
		//console.log(zeArrayCI);
		// Le array de la CI est fini.
		//On output le ticket et le calcul total.
		var ticket = "";
		var CIfinale = 0;
		
		//Pour aller mettre le sous total à la bonne place.
		for (var i = 0; i < zeArrayCI.length; i++){
			ticket += zeArrayCI[i].infoTicket;
			CIfinale += zeArrayCI[i].CIreelle;
			if(!isNaN(zeArrayCI[i].CIreelle)){
				document.querySelectorAll('.resultat-ci')[i].value = zeArrayCI[i].CIreelle.toFixed(2);				
			} else {
				document.querySelectorAll('.resultat-ci')[i].value = 0;
			}
		}		
		//On enlève tout ul déjà dans le truc.
		var cible = document.querySelector('#calcul ul');
		if (cible !== null) {
			cible.parentNode.removeChild(cible);
		}
		//Et l'ancien #ticketTotal.
		cible = document.querySelector('#ticketTotal');
		if (cible !== null) {
			cible.parentNode.removeChild(cible);
		}
		//Si on a pas de total à montrer, on montre rien.
		if(isNaN(CIfinale) || CIfinale == 0){
			document.querySelector('#boite-total-ci').value = 0;
			return 0; //Dead.
		}
	
		var zeTotalOut = document.createElement('div');
		zeTotalOut.setAttribute('id', "ticketTotal");
		zeTotalOut.innerHTML = "Total CI = <strong>"+(parseFloat(CIfinale)).toFixed(2)+"</strong>";
		cible = document.querySelector('#calcul h2');
		cible.parentNode.insertBefore(zeTotalOut, cible.nextSibling);
		
		var zeTicket = document.createElement('ul');
			zeTicket.setAttribute("class","calculCI")
			zeTicket.innerHTML = ticket;
			cible.parentNode.insertBefore(zeTicket,cible.nextSibling);
		
		document.querySelector('#boite-total-ci').value = CIfinale.toFixed(2);
		//Fonction pour les stats au serveur.
	//plus besoin du ticket
	delay(function(){
		for (var i = 0; i < zeArrayCI.length; i++){
		delete zeArrayCI[i].infoTicket;
		}
		envoisStats(CIfinale,zeArrayCI);	
	},15000);//On attends 15 secondes avant de partir la shit.
}
//Prépare les données dans un array d'objet.

function prepDonnées(zeIndex,zeElement,zeArrayCI){
	var zeDonnéesSession = {
			nbSemaines : parseFloat(zeElement.querySelector('.inputNbSemaines').value),
			nbCours : parseInt(zeElement.querySelector('.inputNbCours').value),
			nbStages : parseInt(zeElement.querySelector('.inputNbStages').value),
			liberation: parseFloat(zeElement.querySelector('.inputLibe').value),
			cours : [], //Un array pour les cours.
			stages : [], //Un array pour les stages.
			facteurHP : 0, //Facteur HP
			heuresPrest : 0, //Heures de prestation
			heuresPrep : 0, //heures de préparation
			heuresPrestStgSoins : 0, // Heures de prestation en stage en soins
			NES : 0, // Étudiants par semaines
			PES : 0, // Période Etudiant Semaine
			CIsession : 0,
			CIstages : 0,
			CIreelle : 0,
			infoTicket : "" //Les informations pour le ticket de sortie.					
		};
	//console.log(zeDonnéesSession);
	//Données de la session initialisées, on entre les information pour les cours.
	//var lesDetailsCours = zeElement.querySelectorAll('')
	zeElement.querySelectorAll('.listeCours .unCours .liste-details').forEach(function(zeCours){
		var leCours = {
			codeCours : zeCours.querySelector('.nomCours').value,
			nbHeures: parseInt(zeCours.querySelector('.nbHeures').value),
			nbGroupes: parseInt(zeCours.querySelector('.nbGroupes').value),
			nbEtudiants: parseInt(zeCours.querySelector('.nbEtudiants').value),
			cptPrep : zeCours.querySelector('.cptPrep').checked ? 1 : 0,
			cptPrest : zeCours.querySelector('.cptPrest').checked ? 1 : 0,
			cptPES : zeCours.querySelector('.cptPES').checked ? 1 : 0,
			cptNES : zeCours.querySelector('.cptNES').checked ? 1 : 0,
			stgSoins: zeCours.querySelector('.stgSoins').checked ? 1 : 0
		};
		//On l'ajoute au array dans l'objet de la session.
		zeDonnéesSession.cours.push(leCours);
	});
	//Les stages.	
	zeElement.querySelectorAll('.listeStage .unStage').forEach(function(zeStage){
		var leStage= {
				codeStage : zeStage.querySelector('.nomStage').value,
				NejK : parseFloat(zeStage.querySelector('.nbNejK').value),
				nbEtudiants : parseInt(zeStage.querySelector('.nbEtudiantsStage').value),
				proportion : parseInt(zeStage.querySelector('.propStage').value) / 100				
		};
		zeDonnéesSession.stages.push(leStage);
	});//
	//Toutes les données sont là. On ajoute le "session" au gros truc de la CI.
	zeArrayCI.push(zeDonnéesSession);
}

//Fonction qui va faire le calcul à partir d'un ArrayCI des sesssions/cours.

function calculateur(zeArrayCI){
	//On va faire ça avec une belle boucle for old school, presque C/php style..
	//Weird pour du js/jquery, mais efficace.
	compteSession = zeArrayCI.length;
	for(var i = 0; i < compteSession; i++){
		//D'abord les cours.
		//On y va pour le HP.
		//var zeNbPrep = zeArrayCI[i].nbCours;
		//Avec les nouveaux paramètres, on ne peut plus se fier au nombre de cours annoncer.
		var zeNbPrep = 0;
		//On fait un simple compteur
		for(var j = 0; j < zeArrayCI[i].cours.length; j++){
			if(zeArrayCI[i].cours[j].cptPrep === 1){
				zeNbPrep++;
			}
		}
		if (zeNbPrep <= 2){zeArrayCI[i].facteurHP = 0.9;}
		else if (zeNbPrep == 3){zeArrayCI[i].facteurHP = 1.1;}
		else if (zeNbPrep >= 4){zeArrayCI[i].facteurHP = 1.75;}
		//Maintenant, les heures de préparation et les heures de prestation, NES PES.
		for (var j = 0; j < zeArrayCI[i].cours.length; j++){
			//Prestation
			if(zeArrayCI[i].cours[j].cptPrest === 1 && zeArrayCI[i].cours[j].stgSoins != 1){
				zeArrayCI[i].heuresPrest += zeArrayCI[i].cours[j].nbGroupes * zeArrayCI[i].cours[j].nbHeures;
			}
			//Les stages en soins:
			if(zeArrayCI[i].cours[j].stgSoins === 1){
				zeArrayCI[i].heuresPrestStgSoins += zeArrayCI[i].cours[j].nbGroupes * zeArrayCI[i].cours[j].nbHeures;
			}
			
			//Préparation si le cours n'est pas un extra.
			if (zeArrayCI[i].cours[j].cptPrep === 1){
				zeArrayCI[i].heuresPrep += zeArrayCI[i].cours[j].nbHeures;
			}			
			//NES
			//Il faut plus que 2 heures de cours pour compter les NES.
			if(zeArrayCI[i].cours[j].cptNES === 1){
				zeArrayCI[i].NES += zeArrayCI[i].cours[j].nbEtudiants;
			}
			//PES
			if(zeArrayCI[i].cours[j].cptPES === 1){
				zeArrayCI[i].PES += zeArrayCI[i].cours[j].nbEtudiants * zeArrayCI[i].cours[j].nbHeures;
			}			
		}
		//Good, on est prêt pour le calcul.
		//On commence le "ticket out"
		zeArrayCI[i].infoTicket += "<ul class='calculCI'>";
		zeArrayCI[i].infoTicket += "<h3>Remplacement #"+(i+1).toString()+" ("+zeArrayCI[i].nbSemaines +" semaine"+(zeArrayCI[i].nbSemaines > 1 ?"s" : "") +"):</h3>";
		//Préparation
		//Calcul
		zeArrayCI[i].CIsession  += zeArrayCI[i].facteurHP * zeArrayCI[i].heuresPrep;
		//La ligne ajoutée au info ticket
		if (zeArrayCI[i].nbCours > 0){
			zeArrayCI[i].infoTicket += "<li>"+zeNbPrep+" préparation"+(zeArrayCI[i].nbCours > 1 ? "s" : "")+" | Facteur HP : "+zeArrayCI[i].facteurHP +"</li>";
			zeArrayCI[i].infoTicket += "<li>"+zeArrayCI[i].heuresPrep+" heures à préparer &times; "+zeArrayCI[i].facteurHP+" (HP) = <strong>"+(zeArrayCI[i].heuresPrep * zeArrayCI[i].facteurHP).toFixed(1)+"</strong></li>";
			//Prestation
			if(zeArrayCI[i].heuresPrest > 0){
				zeArrayCI[i].CIsession += zeArrayCI[i].heuresPrest * 1.2;
				//Vers le out
				zeArrayCI[i].infoTicket += "<li>"+zeArrayCI[i].heuresPrest +" heures à donner &times; 1.2 = <strong>"+(zeArrayCI[i].heuresPrest  * 1.2).toFixed(2)+"</strong></li>";
			}
			//Prestation de stage en soins
			if (zeArrayCI[i].heuresPrestStgSoins > 0){
				zeArrayCI[i].CIsession += zeArrayCI[i].heuresPrestStgSoins * 1.28;
				zeArrayCI[i].infoTicket += "<li>Prestation de stage en Soins Infirmiers</li>";
				zeArrayCI[i].infoTicket += "<li>"+zeArrayCI[i].heuresPrestStgSoins +" heures à donner &times 1.28 = <strong>"+(zeArrayCI[i].heuresPrestStgSoins *1.28).toFixed(1)+"</strong></li>";
			}
			//NES | Étudiants par semaines
			if (zeArrayCI[i].NES >=75){
				//Calcul
				zeArrayCI[i].CIsession += zeArrayCI[i].NES * 0.01;
				//Vers le out
				zeArrayCI[i].infoTicket += "<li class='info'>75 étudiants ou plus  (NES &gt; 75)</li>";
				zeArrayCI[i].infoTicket += "<li>"+zeArrayCI[i].NES +" &times; 0.01 = <strong>"+(zeArrayCI[i].NES  * 0.01).toFixed(2)+"</strong></li>";
			}
			//NES 160
			if (zeArrayCI[i].NES > 160){
				var zeSupNES = zeArrayCI[i].NES -160;
				//Calcul
				zeArrayCI[i].CIsession += Math.pow(zeSupNES,2) * 0.1;
				//Vers le out
				zeArrayCI[i].infoTicket += "<li class='info'> Plus de 160 étudiants (NES &gt; 160 )!!! </li>";
				zeArrayCI[i].infoTicket += "<li>("+zeSupNES+" en trop)&sup2; &times; 0.1 = <strong>"+((Math.pow(zeSupNES,2)*0.1).toFixed(2))+" </strong></li>";
			}
			//PES
			if (zeArrayCI[i].PES > 415){
				var zeOverPES = zeArrayCI[i].PES - 415;
				zeTotPES = 415;
			} else{
				var zeOverPES = 0;
				zeTotPES = zeArrayCI[i].PES;
			}
			//Le calcul
			zeArrayCI[i].CIsession += zeTotPES * 0.04;
			zeArrayCI[i].CIsession += zeOverPES * 0.07;
			//Vers le ticket out.
			if (zeArrayCI[i].PES > 0){
				zeArrayCI[i].infoTicket += "<li class='info'>Période-étudiant-semaine (PES) = "+zeArrayCI[i].PES+"</li>";
				zeArrayCI[i].infoTicket += "<li> PES &le; 415 : "+zeTotPES+" &times; "+0.04+" = <strong>"+(zeTotPES * 0.04).toFixed(2)+"</strong></li>";
				if (zeOverPES > 0){
					 zeArrayCI[i].infoTicket += "<li> PES > 415 : "+zeOverPES+" &times; 0.07 = <strong>"+(zeOverPES * 0.07).toFixed(2)+"</strong></li>";
				}
			}
		}
		//Les stages
		//Si le calcul à donner un NaN
		if(isNaN(zeArrayCI[i].CIsession)){
			zeArrayCI[i].CIsession = 0;
		}
		//Pour le ticket
		if(zeArrayCI[i].nbStages > 0){
			zeArrayCI[i].infoTicket += "<li><strong>Les stages:</strong></li>";
			for (var j = 0 ; j < zeArrayCI[i].nbStages; j ++){
				var ciTemp = (zeArrayCI[i].stages[j].nbEtudiants / zeArrayCI[i].stages[j].NejK) * 40 * 0.89 * zeArrayCI[i].stages[j].proportion;
				zeArrayCI[i].CIstages += ciTemp
				//Vers le ticket out.
				zeArrayCI[i].infoTicket += "<li>"+zeArrayCI[i].stages[j].nbEtudiants +" / " + zeArrayCI[i].stages[j].NejK+" &times; 40 &times; 0.89 &times; "+zeArrayCI[i].stages[j].proportion+" = <strong>"+ciTemp.toFixed(2)+"</strong> </li>";
			}
		}
		//On ajoute la Ci des stages.
		zeArrayCI[i].CIsession +=  zeArrayCI[i].CIstages;
		//Libération
		if(zeArrayCI[i].liberation > 0){
			var ciLib = zeArrayCI[i].liberation / 100 * 40;
			zeArrayCI[i].CIsession += ciLib;
			zeArrayCI[i].infoTicket += "<li class='info'>Libération </li>";
			zeArrayCI[i].infoTicket += "<li>" +zeArrayCI[i].liberation+" / 100 &times; 40 = <strong>"+ciLib.toFixed(2)+"</strong></li>";
		}
		//Li du total du remplacement
		zeArrayCI[i].infoTicket += "<li class='info'>CI pour remplacement #"+(i+1)+": <strong>"+zeArrayCI[i].CIsession.toFixed(2)+"</strong></li>";
		//Calcul à la proportionnelle / 15.
		zeArrayCI[i].CIreelle = (zeArrayCI[i].CIsession * zeArrayCI[i].nbSemaines) / 15;
		zeArrayCI[i].infoTicket += "<li><strong>CI réelle:</strong> "+zeArrayCI[i].CIsession.toFixed(2)+" &times; "+zeArrayCI[i].nbSemaines+" semaines&nbsp;/15 = <strong><em>"+zeArrayCI[i].CIreelle.toFixed(2)+"</em></strong></li>";
		zeArrayCI[i].infoTicket += "</ul>"; //Fin de la liste.			
	}
	
	return zeArrayCI;//On redonne l'objet modifié entrée dans la fonction.
}

function tooltips(){
//console.log("ready to tooltip your tooltips!");
// Tooltip only Text		
	
	document.body.addEventListener('mouseenter',function(e){
		e.stopPropagation();
		if(e.target.classList.contains("masterTooltip") &&
			e.target.getAttribute('title') !== null){
			//Pour éviter un double évènement.
			//console.log("Rigtho");				
			var element = e.target;
			var title = element.getAttribute('title');
			element.dataset.tipText = title;
			element.removeAttribute('title');
			var toolTip = document.createElement('p');
			toolTip.classList.add('tooltip');
			var leText = document.createTextNode(title);
			//on va chercher les coordonnées pour le placer.			
			toolTip.appendChild(leText);
			var mousex = e.pageX +20;
			var mousey = e.pageY + 10;
			toolTip.style.top = mousey + "px";
			toolTip.style.left = mousex + "px";
			document.body.appendChild(toolTip);
			montre(toolTip);
		}

	},true);
	
	document.body.addEventListener('mouseleave',function(e){
		e.stopPropagation();
		if(e.target.classList.contains('masterTooltip') &&
			e.target.getAttribute('title') === null){
			var element = e.target;
			var text = element.dataset.tipText;
			element.setAttribute('title',text);
			delete element.dataset.tipText;
			var toolTip = document.querySelector('.tooltip');
			toolTip.parentNode.removeChild(toolTip);
		}
	},true);

	document.body.addEventListener('mousemove',function(e){
		e.stopPropagation();
		if (e.target.classList.contains("masterTooltip")){

			//var element = e.target;
			var mousex = e.pageX + 20;
			var mousey = e.pageY + 10;
			var toolTip = document.querySelector('.tooltip');
			if (toolTip !== null){
				toolTip.style.top = mousey + "px";
				toolTip.style.left = mousex + "px";
			} 
		}
	
	},true);
}
	
	
function envoisStats(zeCI,arrayCI){ 
	var data = new FormData();
	data.append('CI', zeCI);
	data.append('jsObject',JSON.stringify(arrayCI));
	data.append('sixunzerodeux', 1);
	//data	= 	CI : zeCI, 
	//		jsObject : arrayCI, + 
	//	'&sixunzerodeux='+encodeURIComponent(0);
	//console.log(data); 
	fetch("stats.php",{
		method : 'POST',
		body: data}
	).then((promesse) => promesse.text()
	).then((retour)=>{
		console.log(retour);
	});

}

//Pour qu'il y ait un délai de 15 secondes avant que l'information parte.

var delay = (function(){
			var timer = 0;
			return function(callback, ms){
			clearTimeout (timer);
			timer = setTimeout(callback, ms);
			};
	})();

//Pour activer les funfacts
function funcFacts(){
	fetch("funfacts.php",{
		method: "POST",
		body : ""})
	.then((promesse) =>promesse.json())
	.then((facts) => {
		var cible = document.getElementById("compteurTotal");
		cible.textContent = facts.compte + " CI servies.";
	});

}	
//Au document.ready

document.addEventListener("DOMContentLoaded", function(){
	document.querySelector('.inputNbSemaines').focus();
	formatForm();	
	calculeMaCI();
	tooltips();
	funcFacts();
});
