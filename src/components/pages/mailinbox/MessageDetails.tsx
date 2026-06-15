import React from 'react';
import MessageWrapper from './MessageWrapper';

import { messages } from '@/data/mailInbox';

const MessageDetails = () => {
  return (
    <>
      <MessageWrapper sender={messages[0]}>
        <p className="text-muted-500">Hey man,</p>
        <p className="text-muted-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quare conare,
          quaeso. Prave, nequiter, turpiter cenabat;
          <span className="italic">
            Quid igitur, inquit, eos responsuros putas?
          </span>
          Erit enim mecum, si tecum erit.
        </p>

        <p className="text-muted-500">
          Ratio enim nostra consentit, pugnat oratio. Age sane, inquam. Duo
          Reges: constructio interrete. Beatus sibi videtur esse moriens. Sed
          ego in hoc resisto;
          <span className="italic">Idemne, quod iucunde?</span>
        </p>
        <p className="text-muted-500">
          <strong>Tamen a proposito, inquam, aberramus.</strong> Quid de
          Pythagora?
        </p>
        <p className="text-muted-500">
          {' '}
          Cur deinde Metrodori liberos commendas? Non dolere, inquam, istud quam
          vim habeat postea videro; Pauca mutat vel plura sane; Quamquam ab iis
          philosophiam et omnes ingenuas disciplinas habemus;
        </p>
        <p className="text-muted-500">Christina Chu</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[1]}>
        <p className="text-muted-500">Hey Clark,</p>
        <p className="text-muted-500">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Haec igitur
          Epicuri non probo, inquam. Nihil sane.
          <strong>Efficiens dici potest.</strong>
          <span className="italic">Urgent tamen et nihil remittunt.</span> Ea
          possunt paria non esse. Duo Reges: constructio interrete.
        </p>
        <ul className="ms-8 flex list-outside list-disc flex-col gap-1 text-muted-500">
          <li>
            Ab his oratores, ab his imperatores ac rerum publicarum principes
            extiterunt.
          </li>
          <li>Eiuro, inquit adridens, iniquum, hac quidem de re;</li>
        </ul>
        <p className="text-muted-500">
          Tum Triarius: Posthac quidem, inquit, audacius. Quodsi ipsam
          honestatem undique pertectam atque absolutam. Comprehensum, quod
          cognitum non habet?
        </p>
        <p className="text-muted-500">
          <span className="italic">
            Nonne igitur tibi videntur, inquit, mala?
          </span>{' '}
          Poterat autem inpune; Nunc omni virtuti vitium contrario nomine
          opponitur.
        </p>
        <p className="text-muted-500">Sincerely,</p>
        <p className="text-muted-500">Robert Filburr - Cofounder</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[2]}>
        <p>Hi Clark,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suo genere
          perveniant ad extremum; Non potes, nisi retexueris illa.
        </p>
        <ul>
          <li>Si id dicis, vicimus.</li>
          <li>
            Roges enim Aristonem, bonane ei videantur haec: vacuitas doloris,
            divitiae, valitudo;
          </li>
          <li>Sed ille, ut dixi, vitiose.</li>
          <li>
            Nam, ut paulo ante docui, augendae voluptatis finis est doloris
            omnis amotio.
          </li>
          <li>
            Nam, ut saepe iam dixi, in infirma aetate inbecillaque mente vis
            naturae quasi per caliginem cernitur;
          </li>
        </ul>
        <p>
          <mark>
            Deinde disputat, quod cuiusque generis animantium statui deceat
            extremum.
          </mark>
          Ne amores quidem sanctos a sapiente alienos esse arbitrantur. Qui est
          in parvis malis. Sit enim idem caecus, debilis. Hic nihil fuit, quod
          quaereremus.
        </p>
        <p>
          Negat esse eam, inquit, propter se expetendam. Collatio igitur ista te
          nihil iuvat. Rationis enim perfectio est virtus; At certe gravius.
          Laboro autem non sine causa; Nam Pyrrho, Aristo, Erillus iam diu
          abiecti.
        </p>
        <p>
          Nam quid possumus facere melius? Primum divisit ineleganter; Duo
          Reges: constructio interrete. Erat enim Polemonis. Equidem e Cn.
        </p>

        <p>Melany Wright</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[3]}>
        <p>Hi M. Smith,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nos commodius
          agimus. Si longus, levis;
          <a href="#" target="_blank">
            Summum ením bonum exposuit vacuitatem doloris;
          </a>
          Eadem fortitudinis ratio reperietur. Duo Reges: constructio interrete.
          Facile est hoc cernere in primis puerorum aetatulis.
        </p>
        <ul>
          <li>Sed residamus, inquit, si placet.</li>
          <li>
            Parvi enim primo ortu sic iacent, tamquam omnino sine animo sint.
          </li>
          <li>Beatus autem esse in maximarum rerum timore nemo potest.</li>
          <li>
            Illa argumenta propria videamus, cur omnia sint paria peccata.
          </li>
        </ul>

        <p>Daniel</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[4]}>
        <p>Hey bro,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nos commodius
          agimus. Si longus, levis;
          <a href="http://loripsum.net/" target="_blank">
            Summum ením bonum exposuit vacuitatem doloris;
          </a>
          Eadem fortitudinis ratio reperietur. Duo Reges: constructio interrete.
          Facile est hoc cernere in primis puerorum aetatulis.
        </p>
        <ul>
          <li>Sed residamus, inquit, si placet.</li>
          <li>
            Parvi enim primo ortu sic iacent, tamquam omnino sine animo sint.
          </li>
          <li>Beatus autem esse in maximarum rerum timore nemo potest.</li>
          <li>
            Illa argumenta propria videamus, cur omnia sint paria peccata.
          </li>
        </ul>

        <p>Just call me after work.</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[5]}>
        <p>Hi,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          <mark>Quam nemo umquam voluptatem appellavit, appellat;</mark>
          <mark>Sequitur disserendi ratio cognitioque naturae;</mark> Ea possunt
          paria non esse. Poterat autem inpune;
        </p>
        <ul>
          <li>Urgent tamen et nihil remittunt.</li>
          <li>
            Miserum hominem! Si dolor summum malum est, dici aliter non potest.
          </li>
          <li>
            Quid igitur dubitamus in tota eius natura quaerere quid sit
            effectum?
          </li>
        </ul>
        <p>
          <a href="http://loripsum.net/" target="_blank">
            Duo Reges: constructio interrete.
          </a>
          Satis est ad hoc responsum. Primum in nostrane potestate est, quid
          meminerimus?
          <a href="http://loripsum.net/" target="_blank">
            Nihil sane.
          </a>
          <a href="http://loripsum.net/" target="_blank">
            Sit sane ista voluptas.
          </a>
        </p>

        <p>Let me know when you have time to read it.</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[6]}>
        <p>Hey Tony,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quid adiuvas?
          Philosophi autem in suis lectulis plerumque moriuntur. Reguli
          reiciendam; Si autem id non concedatur, non continuo vita beata
          tollitur. <mark>Quod quidem nobis non saepe contingit.</mark>
        </p>
        <p>
          <a href="http://loripsum.net/" target="_blank">
            Illa tamen simplicia, vestra versuta.
          </a>
          Ea possunt paria non esse. Quid adiuvas? Praeclarae mortes sunt
          imperatoriae;
        </p>
        <ul>
          <li>Si enim ita est, vide ne facinus facias, cum mori suadeas.</li>
          <li>In eo enim positum est id, quod dicimus esse expetendum.</li>
          <li>
            Minime id quidem, inquam, alienum, multumque ad ea, quae quaerimus,
            explicatio tua ista profecerit.
          </li>
          <li>
            Quae qui non vident, nihil umquam magnum ac cognitione dignum
            amaverunt.
          </li>
        </ul>
        <p>
          Duo Reges: constructio interrete. Qui est in parvis malis. Paria sunt
          igitur.
        </p>

        <p>Anna</p>
      </MessageWrapper>
      <MessageWrapper sender={messages[7]}>
        <p>Hi,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          <a href="#" target="_blank">
            Nunc haec primum fortasse audientis servire debemus.
          </a>
          At iste non dolendi status non vocatur voluptas. Quae duo sunt, unum
          facit. Etiam beatissimum? Haec quo modo conveniant, non sane
          intellego. Duo Reges: constructio interrete.
        </p>
        <ul>
          <li>Nam Pyrrho, Aristo, Erillus iam diu abiecti.</li>
          <li>
            Maximas vero virtutes iacere omnis necesse est voluptate dominante.
          </li>
        </ul>

        <p>Mike Wilson</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[8]}>
        <p>Hi M. Smith,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nos commodius
          agimus. Si longus, levis;
          <a href="#" target="_blank">
            Summum ením bonum exposuit vacuitatem doloris;
          </a>
          Eadem fortitudinis ratio reperietur. Duo Reges: constructio interrete.
          Facile est hoc cernere in primis puerorum aetatulis.
        </p>
        <ul>
          <li>Sed residamus, inquit, si placet.</li>
          <li>
            Parvi enim primo ortu sic iacent, tamquam omnino sine animo sint.
          </li>
          <li>Beatus autem esse in maximarum rerum timore nemo potest.</li>
          <li>
            Illa argumenta propria videamus, cur omnia sint paria peccata.
          </li>
        </ul>

        <p>Melody</p>
      </MessageWrapper>

      <MessageWrapper sender={messages[9]}>
        <p>Hi Clark,</p>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quid adiuvas?
          Dat enim intervalla et relaxat. Et nemo nimium beatus est; Claudii
          libidini, qui tum erat summo ne imperio, dederetur. Duo Reges:
          constructio interrete.
        </p>
        <p>
          Sedulo, inquam, faciam. Certe, nisi voluptatem tanti aestimaretis.
          <a href="http://loripsum.net/" target="_blank">
            Recte, inquit, intellegis.
          </a>
          Ergo, inquit, tibi Q. Recte, inquit, intellegis.
        </p>
        <ul>
          <li>Quid nunc honeste dicit?</li>
          <li>
            Nos quidem Virtutes sic natae sumus, ut tibi serviremus, aliud
            negotii nihil habemus.
          </li>
          <li>
            Negabat igitur ullam esse artem, quae ipsa a se proficisceretur;
          </li>
        </ul>
        <p>
          Satis est ad hoc responsum. Quod iam a me expectare noli. Confecta res
          esset. Bonum integritas corporis: misera debilitas. Illum mallem
          levares, quo optimum atque humanissimum virum, Cn. Utrum igitur tibi
          litteram videor an totas paginas commovere?
        </p>
        <p>Ray</p>
      </MessageWrapper>
    </>
  );
};

export default MessageDetails;
