// Service guides for the blog. Each post lives in its own file in this folder.
// Publish dates live in dates.js. The blog page lists the newest first.
import japaneseTattooDesigns from './japaneseTattooDesigns.js';
import earTypes from './earTypes.js';
import halfSleeveTattooIdeas from './halfSleeveTattooIdeas.js';
import helixHealing from './helixHealing.js';
import tattooCoverUp from './tattooCoverUp.js';
import noseStud from './noseStud.js';
import sleeveTattooCost from './sleeveTattooCost.js';
import rookPiercing from './rookPiercing.js';
import smallDesignTattoo from './smallDesignTattoo.js';
import septumNostril from './septumNostril.js';
import scriptFontStyles from './scriptFontStyles.js';
import outerConch from './outerConch.js';
import realisticTattoos from './realisticTattoos.js';
import floatingNavel from './floatingNavel.js';
import roseColourMeanings from './roseColourMeanings.js';
import dermalAnchor from './dermalAnchor.js';
import animeTattoo from './animeTattoo.js';
import geometricTattooDesigns from './geometricTattooDesigns.js';
import neoTraditionalTattoos from './neoTraditionalTattoos.js';
import tattooNumbingCream from './tattooNumbingCream.js';
import japaneseDragon from './japaneseDragon.js';
import labretPiercing from './labretPiercing.js';
import handTattoos from './handTattoos.js';
import tonguePiercing from './tonguePiercing.js';
import painScale from './painScale.js';
import forwardHelix from './forwardHelix.js';
import butterflyMeaning from './butterflyMeaning.js';
import salineSpray from './salineSpray.js';
import floralDesign from './floralDesign.js';
import mensEar from './mensEar.js';
import forearmSleeve from './forearmSleeve.js';
import tripleHelix from './tripleHelix.js';
import traditionalAmerican from './traditionalAmerican.js';
import daithMigraines from './daithMigraines.js';
import animalMeanings from './animalMeanings.js';
import industrialBar from './industrialBar.js';
import childName from './childName.js';
import smallTattooCost from './smallTattooCost.js';
import secondSkin from './secondSkin.js';
import walkIn from './walkIn.js';

const wordsIn = (text) => text.split(/\s+/).filter(Boolean).length;

export const SERVICE_POSTS = [
  japaneseTattooDesigns,
  earTypes,
  halfSleeveTattooIdeas,
  helixHealing,
  tattooCoverUp,
  noseStud,
  sleeveTattooCost,
  rookPiercing,
  smallDesignTattoo,
  septumNostril,
  scriptFontStyles,
  outerConch,
  realisticTattoos,
  floatingNavel,
  roseColourMeanings,
  dermalAnchor,
  animeTattoo,
  geometricTattooDesigns,
  neoTraditionalTattoos,
  tattooNumbingCream,
  japaneseDragon,
  labretPiercing,
  handTattoos,
  tonguePiercing,
  painScale,
  forwardHelix,
  butterflyMeaning,
  salineSpray,
  floralDesign,
  mensEar,
  forearmSleeve,
  tripleHelix,
  traditionalAmerican,
  daithMigraines,
  animalMeanings,
  industrialBar,
  childName,
  smallTattooCost,
  secondSkin,
  walkIn,
].map((post) => ({
  ...post,
  author: 'The Tattoo House',
  readTime: `${Math.ceil(wordsIn(post.content) / 200)} min read`,
}));
