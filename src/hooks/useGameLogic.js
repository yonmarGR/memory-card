import { useEffect, useState } from "react";
import { triggerConfetti } from "./useConfetti";

export const useGameLogic = (cardValues) => {
  const [cards, setCards] = useState([]);
  const [flippedCards, setFlippedCards] = useState([]);
  const [matchedCards, setMatchedCards] = useState([]);
  const [score, setScore] = useState(0);
  const [moves, setMoves] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const shuffleArray = (array) => {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  };

  const initializeGame = () => {
    // SHUFFLE THE CARDS
    const shuffled = shuffleArray(cardValues);

    const finalCards = shuffled.map((value, index) => ({
      id: index,
      value,
      isFlipped: false,
      isMatched: false,
    }));

    setCards(finalCards);
    setIsLocked(false);
    setMoves(0);
    setScore(0);
    setMatchedCards([]);
    setFlippedCards([]);
  };

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (matchedCards.length === cardValues.length && cardValues.length > 0) {
      // Trigger confetti with a small delay for better UX
      setTimeout(() => {
        triggerConfetti();
      }, 500);
    }
  }, [matchedCards.length, cardValues.length]);

  const handleCardClick = (card) => {
    // Do not allow clicking if card is already flipped, matched
    if (
      card.isFlipped ||
      card.isMatched ||
      isLocked ||
      flippedCards.length === 2
    ) {
      return;
    }

    // Update card flipped state
    const newCards = cards.map((nc) => {
      if (nc.id == card.id) {
        return { ...nc, isFlipped: true };
      } else {
        return nc;
      }
    });

    setCards(newCards);

    const newFlippedCards = [...flippedCards, card.id];
    setFlippedCards(newFlippedCards);

    // Check for match if two cards are flipped
    if (flippedCards.length === 1) {
      setIsLocked(true);
      const firstCard = cards[flippedCards[0]];

      if (firstCard.value === card.value) {
        setTimeout(() => {
          setMatchedCards((prev) => [...prev, firstCard.id, card.id]);
          setScore((prev) => prev + 1);

          setCards((prev) =>
            prev.map((nmc) => {
              if (nmc.id === card.id || nmc.id === firstCard.id) {
                return { ...nmc, isMatched: true };
              } else {
                return nmc;
              }
            })
          );
          setFlippedCards([]);
          setIsLocked(false);
        }, 500);
      } else {
        // flip back card one and two
        setTimeout(() => {
          const flippedBackCard = newCards.map((nc) => {
            if (newFlippedCards.includes(nc.id) || nc.id === card.id) {
              return { ...nc, isFlipped: false };
            } else {
              return nc;
            }
          });

          setCards(flippedBackCard);
          setIsLocked(false);
          setFlippedCards([]);
        }, 1000);
      }

      setMoves((prev) => prev + 1);
    }
  };

  const isGameComplete = matchedCards.length === cardValues.length;

  return { 
    cards, 
    score, 
    moves, 
    isGameComplete, 
    initializeGame,
    handleCardClick,
  }
};
