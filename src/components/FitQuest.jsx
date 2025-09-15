import React, { useState, useEffect } from 'react';

const FitQuest = () => {
  // Hardcoded data structures
  const FANTASY_CLASSES = {
    warrior: {
      name: "Warrior",
      description: "Masters of strength and power. Their workouts focus on raw strength training."
    },
    ranger: {
      name: "Ranger",
      description: "Swift and enduring. Their quests involve stamina, endurance, and full-body circuits."
    },
    rogue: {
      name: "Rogue",
      description: "Agile and explosive. They specialize in HIIT, plyometrics, and bodyweight agility."
    }
  };

  const QUEST_STORY = [
    {
      chapter: 1,
      title: "The Goblin Menace",
      narrative: "The village of Oakvale is besieged by goblins! To build the strength to defend the walls, you must complete the 'Foundational Might' workout.",
      workout: {
        title: "Foundational Might",
        exercises: ["3x10 Push-ups", "3x15 Bodyweight Squats", "2x60s Plank"],
        xp: 50
      }
    },
    {
      chapter: 2,
      title: "The Whispering Woods",
      narrative: "A vital message must reach the capital. You must traverse the treacherous Whispering Woods, a test of pure endurance.",
      workout: {
        title: "Forest Sprint",
        exercises: ["20-minute Run/Jog", "3x20 Walking Lunges", "3x15 Jumping Jacks"],
        xp: 50
      }
    },
    {
      chapter: 3,
      title: "The Dragon's Peak",
      narrative: "The final challenge awaits at Dragon's Peak. Only an explosive burst of power will see you to the summit and glory!",
      workout: {
        title: "Peak Ascent",
        exercises: ["5x5 Burpees", "3x12 High Knees (per leg)", "3x10 Jump Squats"],
        xp: 50
      }
    }
  ];

  const XP_PER_LEVEL = 100;

  // Component state
  const [character, setCharacter] = useState(null);
  const [screen, setScreen] = useState('creation');
  const [characterName, setCharacterName] = useState('');
  const [selectedClass, setSelectedClass] = useState(null);
  const [completionMessage, setCompletionMessage] = useState('');
  const [debugLog, setDebugLog] = useState([]);

  // Debug logging function
  const addDebugLog = (message) => {
    console.log(message);
    setDebugLog(prev => [...prev, `${new Date().toLocaleTimeString()}: ${message}`]);
  };

  // Log state changes
  useEffect(() => {
    addDebugLog(`Screen changed to: ${screen}`);
  }, [screen]);

  useEffect(() => {
    if (character) {
      addDebugLog(`Character updated: ${JSON.stringify(character)}`);
    }
  }, [character]);

  // Handle character creation
  const handleCreateCharacter = (e) => {
    if (e) e.preventDefault();
    addDebugLog(`Create button clicked. Name: ${characterName}, Class: ${selectedClass}`);
    
    if (characterName && selectedClass) {
      addDebugLog(`Creating character with name: ${characterName} and class: ${selectedClass}`);
      
      const newCharacter = {
        name: characterName,
        class: selectedClass,
        level: 1,
        xp: 0,
        chapter: 0
      };
      
      setCharacter(newCharacter);
      setScreen('hub');
      addDebugLog(`Character set and screen changed to hub`);
    } else {
      addDebugLog(`Cannot create character - missing name or class`);
    }
  };

  // Handle input changes
  const handleNameChange = (e) => {
    setCharacterName(e.target.value);
    addDebugLog(`Name changed to: ${e.target.value}`);
  };

  // Handle class selection
  const handleClassSelect = (classKey) => {
    setSelectedClass(classKey);
    addDebugLog(`Class selected: ${classKey}`);
  };

  // Handle workout completion
  const handleCompleteWorkout = () => {
    if (!character) {
      addDebugLog("Cannot complete workout - no character");
      return;
    }
    
    addDebugLog(`Completing workout for chapter: ${character.chapter + 1}`);
    
    const currentChapter = QUEST_STORY[character.chapter];
    const newXp = character.xp + currentChapter.workout.xp;
    
    // Calculate if level up occurs
    const currentLevel = character.level;
    const xpNeededForNextLevel = currentLevel * XP_PER_LEVEL;
    const doesLevelUp = newXp >= xpNeededForNextLevel;
    
    // Prepare updated character
    let updatedCharacter = {
      ...character,
      xp: newXp
    };
    
    // Handle level up
    if (doesLevelUp) {
      updatedCharacter = {
        ...updatedCharacter,
        level: currentLevel + 1
      };
      
      // Show level up message
      setCompletionMessage(`Congratulations! You've reached Level ${currentLevel + 1}!`);
      setTimeout(() => setCompletionMessage(''), 3000);
      addDebugLog(`Level up! New level: ${currentLevel + 1}`);
    }
    
    // Check if there's a next chapter
    if (character.chapter < QUEST_STORY.length - 1) {
      updatedCharacter = {
        ...updatedCharacter,
        chapter: character.chapter + 1
      };
      addDebugLog(`Moving to next chapter: ${character.chapter + 2}`);
    } else {
      // Final chapter completed
      setCompletionMessage("You've completed all quests! You are a true hero!");
      addDebugLog(`All chapters completed!`);
    }
    
    setCharacter(updatedCharacter);
  };

  // Reset the component for testing
  const handleReset = () => {
    setCharacter(null);
    setScreen('creation');
    setCharacterName('');
    setSelectedClass(null);
    setCompletionMessage('');
    addDebugLog(`Component reset`);
  };

  // Render Character Creation Screen
  const renderCreationScreen = () => {
    return (
      <div style={styles.creationContainer}>
        <h2 style={styles.heading}>Create Your Hero</h2>
        
        <div style={styles.inputContainer}>
          <input
            type="text"
            placeholder="Enter your hero's name"
            value={characterName}
            onChange={handleNameChange}
            style={styles.nameInput}
          />
        </div>
        
        <h3 style={styles.subheading}>Choose Your Class</h3>
        
        <div style={styles.classesContainer}>
          {Object.entries(FANTASY_CLASSES).map(([key, cls]) => (
            <div
              key={key}
              style={{
                ...styles.classCard,
                ...(selectedClass === key ? styles.classCardSelected : {})
              }}
              onClick={() => handleClassSelect(key)}
            >
              <h4 style={styles.className}>{cls.name}</h4>
              <p style={styles.classDescription}>{cls.description}</p>
            </div>
          ))}
        </div>
        
        <button
          onClick={handleCreateCharacter}
          disabled={!characterName || !selectedClass}
          style={{
            ...styles.beginButton,
            ...(!characterName || !selectedClass ? styles.beginButtonDisabled : {})
          }}
        >
          Begin Your Quest
        </button>
        
        {/* Debug button */}
        <button 
          onClick={handleReset}
          style={styles.debugButton}
        >
          Reset (Debug)
        </button>
      </div>
    );
  };

  // Render Main Quest Hub Screen
  const renderHubScreen = () => {
    if (!character) {
      addDebugLog("No character data available for hub screen");
      return <div>Error: No character data</div>;
    }
    
    const currentChapter = QUEST_STORY[character.chapter];
    const xpProgress = character.xp % XP_PER_LEVEL;
    const xpPercentage = (xpProgress / XP_PER_LEVEL) * 100;
    const isFinalChapter = character.chapter === QUEST_STORY.length - 1;
    const xpNeededForNextLevel = character.level * XP_PER_LEVEL;
    
    return (
      <div style={styles.hubContainer}>
        {/* Debug info panel */}
        <div style={styles.debugPanel}>
          <h4>Debug Information</h4>
          <button 
            onClick={() => setDebugLog([])}
            style={styles.debugButton}
          >
            Clear Log
          </button>
          <div style={styles.debugLog}>
            {debugLog.slice(-10).map((log, index) => (
              <div key={index} style={styles.debugLogEntry}>{log}</div>
            ))}
          </div>
        </div>
        
        {/* Completion Message */}
        {completionMessage && (
          <div style={styles.completionMessage}>
            <h3 style={styles.congratsTitle}>{completionMessage}</h3>
          </div>
        )}
        
        {/* Character Sheet */}
        <div style={styles.characterSheet}>
          <h2 style={styles.characterName}>{character.name}</h2>
          <div style={styles.characterDetails}>
            <span style={styles.characterClass}>
              {FANTASY_CLASSES[character.class].name}
            </span>
            <span style={styles.characterLevel}>Level {character.level}</span>
          </div>
          
          <div style={styles.xpContainer}>
            <div style={styles.xpLabel}>
              XP: {xpProgress}/{XP_PER_LEVEL} (Total: {character.xp})
            </div>
            <div style={styles.xpBar}>
              <div style={{...styles.xpProgress, width: `${xpPercentage}%`}}></div>
            </div>
            <div style={styles.xpNeeded}>
              {xpNeededForNextLevel - character.xp} XP needed for next level
            </div>
          </div>
        </div>
        
        {/* Story & Workout */}
        <div style={styles.questContainer}>
          <h3 style={styles.chapterTitle}>
            Chapter {currentChapter.chapter + 1}: {currentChapter.title}
          </h3>
          <p style={styles.narrative}>{currentChapter.narrative}</p>
          
          <div style={styles.workoutCard}>
            <h4 style={styles.workoutTitle}>{currentChapter.workout.title}</h4>
            <p style={styles.xpReward}>XP Reward: {currentChapter.workout.xp}</p>
            <h5>Exercises:</h5>
            <ul style={styles.exerciseList}>
              {currentChapter.workout.exercises.map((exercise, index) => (
                <li key={index} style={styles.exerciseItem}>{exercise}</li>
              ))}
            </ul>
          </div>
          
          {!isFinalChapter || character.xp < xpNeededForNextLevel ? (
            <button
              onClick={handleCompleteWorkout}
              style={styles.completeButton}
            >
              {isFinalChapter ? "Complete Final Quest!" : "I Completed This Feat!"}
            </button>
          ) : (
            <div style={styles.completionMessage}>
              <h3 style={styles.congratsTitle}>Congratulations, Hero!</h3>
              <p>You've completed all the quests and saved the kingdom!</p>
              <p>Final Level: {character.level}</p>
              <p>Total XP Earned: {character.xp}</p>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div style={styles.container}>
      {screen === 'creation' ? renderCreationScreen() : renderHubScreen()}
    </div>
  );
};

// CSS-in-JS styles
const styles = {
  container: {
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    backgroundColor: '#1A1A2E',
    color: '#FFFFFF',
    minHeight: '100vh',
    padding: '20px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center'
  },
  creationContainer: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    maxWidth: '600px',
    width: '100%'
  },
  heading: {
    color: '#FAD02C',
    fontSize: '2.5rem',
    marginBottom: '30px',
    textAlign: 'center'
  },
  subheading: {
    color: '#836FFF',
    fontSize: '1.5rem',
    margin: '20px 0'
  },
  inputContainer: {
    width: '100%',
    marginBottom: '20px'
  },
  nameInput: {
    width: '100%',
    padding: '12px',
    fontSize: '1rem',
    borderRadius: '4px',
    borderWidth: '2px',
borderStyle: 'solid',
borderColor: '#836FFF',
    backgroundColor: '#0F3460',
    color: '#FFFFFF'
  },
  classesContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '20px',
    marginBottom: '30px'
  },
  classCard: {
   borderWidth: '2px',
    borderStyle: 'solid',
    borderColor: '#836FFF',
    borderRadius: '8px',
    padding: '20px',
    width: '180px',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    backgroundColor: '#0F3460'
  },
  classCardSelected: {
    borderColor: '#FAD02C',
    transform: 'scale(1.05)',
    boxShadow: '0 0 15px rgba(250, 208, 44, 0.5)'
  },
  className: {
    color: '#FAD02C',
    marginTop: '0',
    textAlign: 'center'
  },
  classDescription: {
    fontSize: '0.9rem',
    lineHeight: '1.4'
  },
  beginButton: {
    backgroundColor: '#FAD02C',
    color: '#1A1A2E',
    border: 'none',
    padding: '12px 30px',
    fontSize: '1.2rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    marginTop: '20px',
    marginBottom: '10px'
  },
  beginButtonDisabled: {
    backgroundColor: '#555',
    cursor: 'not-allowed',
    opacity: 0.6
  },
  debugButton: {
    backgroundColor: '#836FFF',
    color: '#FFFFFF',
    border: 'none',
    padding: '8px 15px',
    fontSize: '0.9rem',
    borderRadius: '4px',
    cursor: 'pointer',
    margin: '5px'
  },
  hubContainer: {
    maxWidth: '800px',
    width: '100%'
  },
  characterSheet: {
    backgroundColor: '#0F3460',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '30px',
    borderWidth: '2px',
borderStyle: 'solid',
borderColor: '#836FFF'
  },
  characterName: {
    color: '#FAD02C',
    margin: '0 0 10px 0'
  },
  characterDetails: {
    display: 'flex',
    justifyContent: 'space-between',
    marginBottom: '15px'
  },
  characterClass: {
    color: '#836FFF',
    fontWeight: 'bold'
  },
  characterLevel: {
    color: '#FFFFFF'
  },
  xpContainer: {
    marginTop: '15px'
  },
  xpLabel: {
    marginBottom: '5px',
    fontSize: '0.9rem'
  },
  xpBar: {
    height: '20px',
    backgroundColor: '#1A1A2E',
    borderRadius: '10px',
    overflow: 'hidden'
  },
  xpProgress: {
    height: '100%',
    backgroundColor: '#FAD02C',
    transition: 'width 0.5s ease'
  },
  xpNeeded: {
    fontSize: '0.8rem',
    marginTop: '5px',
    color: '#836FFF'
  },
  questContainer: {
    backgroundColor: '#0F3460',
    padding: '20px',
    borderRadius: '8px',
    borderWidth: '2px',
borderStyle: 'solid',
borderColor: '#836FFF'
  },
  chapterTitle: {
    color: '#FAD02C',
    marginTop: '0'
  },
  narrative: {
    lineHeight: '1.6',
    marginBottom: '20px'
  },
  workoutCard: {
    backgroundColor: '#1A1A2E',
    padding: '15px',
    borderRadius: '6px',
    marginBottom: '20px'
  },
  workoutTitle: {
    color: '#836FFF',
    marginTop: '0'
  },
  xpReward: {
    color: '#FAD02C',
    fontWeight: 'bold',
    margin: '5px 0'
  },
  exerciseList: {
    paddingLeft: '20px',
    margin: '10px 0'
  },
  exerciseItem: {
    marginBottom: '8px',
    lineHeight: '1.4'
  },
  completeButton: {
    backgroundColor: '#FAD02C',
    color: '#1A1A2E',
    border: 'none',
    padding: '12px 25px',
    fontSize: '1rem',
    borderRadius: '4px',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
    width: '100%'
  },
  completionMessage: {
    textAlign: 'center',
    padding: '20px',
    backgroundColor: '#0F3460',
    borderRadius: '8px',
    marginBottom: '20px',
    border: '2px solid #FAD02C'
  },
  congratsTitle: {
    color: '#FAD02C',
    fontSize: '2rem'
  }
};

export default FitQuest;