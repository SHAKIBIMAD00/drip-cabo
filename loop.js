// p-1

function newPrice(currentPrice, discount) {
 
    if (typeof currentPrice !== "number" || typeof discount !== "number") {
        return "Invalid";
    }

    if (discount < 0 || discount > 100) {
        return "Invalid" ;
    }

    let discountAmount = (currentPrice * discount) / 100; 
    let finalPrice = currentPrice - discountAmount;

    
    return finalPrice.toFixed (3) ;
}


// p-2

function validOtp(input) {
   
    if (typeof input !== 'string') {
        return "Invalid";
    }
    
    
    if (input.length !== 8) {
        return false;
    }
    
   
    if (!input.startsWith("ph-")) {
        return false;
    }
    
    return true;
}





// p-3

function finalScore(omr) {

    if (typeof omr !== "object" || omr === null || Array.isArray(omr)) {
        return "Invalid";
    }

    let { right, wrong, skip } = omr;

  
    if (
        typeof right !== "number" ||
        typeof wrong !== "number" ||
        typeof skip !== "number"
    ) {
        return "Invalid";
    }

   
    if (right + wrong + skip !== 100) {
        return "Invalid";
    }

    let score = (right * 1) - (wrong * 0.5);

   
    return Math.round(score);
}


// p-4


function gonoVote(array) {


    if (!Array.isArray(array)) {
        return "Invalid";
    }


    let haCount = 0 ;
    let naCount = 0 ;

 
    for (let vote of array) {
        if (vote === "ha") {
            haCount++;
        } else if (vote === "na") {
            naCount++ ;
        }
    }


    if (haCount > naCount) {
        return true;
    } else if (haCount === naCount) {
        return "equal" ;
    } else {
        return false ;
    }
}




// p-5



function analyzeText(text) {
  
  if (typeof text !== "string") {
    return "Invalid" ;
  }

  
  const Text = text.trim();

  
  if (Text.length === 0) {
    return "Invalid";
  }

  const words = Text.split(" ");

  let longestWord = "";

  for (let word of words) {
    if (word.length > longestWord.length) {
      longestWord = word;
    }
  }

  const tokenCount = Text.split(" ").join("").length;

  return {
    longwords: longestWord,
    token: tokenCount
  };
}





