import React, { useState, useEffect } from 'react';
import { 
  Dumbbell, 
  Target, 
  User, 
  Clock, 
  Heart, 
  Sparkles, 
  Play, 
  Pause, 
  RotateCcw,
  Volume2,
  Eye,
  EyeOff,
  ChevronRight,
  ChevronLeft,
  Check,
  X,
  HelpCircle,
  Award,
  Calendar,
  BarChart3,
  Settings,
  Share2,
  Download
} from 'lucide-react';

const App = () => {
  // User profile and preferences
  const [userProfile, setUserProfile] = useState({
    name: 'Alex',
    fitnessLevel: 'beginner',
    goals: ['strength', 'mobility'],
    availableEquipment: ['none'],
    mobilityRestrictions: ['none'],
    timeAvailable: 30,
    medicalConsiderations: ''
  });

  // Workout state
  const [currentWorkout, setCurrentWorkout] = useState(null);
  const [workoutHistory, setWorkoutHistory] = useState([]);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timer, setTimer] = useState(0);
  const [showInstructions, setShowInstructions] = useState(true);

  // Exercise database
  const exerciseDatabase = {
    strength: [
      {
        id: 1,
        name: 'Chair Squats',
        description: 'Sit and stand from a chair with controlled movement',
        difficulty: 'beginner',
        equipment: ['chair'],
        mobility: ['lower-body', 'seated-friendly'],
        duration: 45,
        reps: '10-12',
        sets: 3,
        instructions: [
          'Sit tall on the edge of a sturdy chair',
          'Place feet shoulder-width apart',
          'Lean slightly forward and stand up',
          'Slowly lower back down with control',
          'Keep chest up and back straight'
        ],
        adaptations: {
          wheelchair: 'Perform seated leg extensions instead',
          limitedMobility: 'Use armrests for support when standing'
        }
      },
      {
        id: 2,
        name: 'Wall Push-ups',
        description: 'Upper body strength building using wall support',
        difficulty: 'beginner',
        equipment: ['wall'],
        mobility: ['upper-body', 'standing-friendly'],
        duration: 40,
        reps: '8-12',
        sets: 3,
        instructions: [
          'Stand facing wall, arms length away',
          'Place hands on wall at shoulder height',
          'Slowly bend elbows, bringing chest to wall',
          'Push back to starting position',
          'Keep body in straight line'
        ],
        adaptations: {
          wheelchair: 'Perform seated chest press with resistance bands',
          limitedMobility: 'Reduce range of motion as needed'
        }
      }
    ],
    cardio: [
      {
        id: 3,
        name: 'Seated Marching',
        description: 'Low-impact cardio while seated',
        difficulty: 'beginner',
        equipment: ['chair'],
        mobility: ['seated-friendly', 'lower-body'],
        duration: 60,
        reps: '30 seconds',
        sets: 3,
        instructions: [
          'Sit tall with back straight',
          'Lift right knee toward chest',
          'Lower and lift left knee',
          'Continue alternating knees',
          'Maintain steady breathing'
        ],
        adaptations: {
          wheelchair: 'Perfect for wheelchair users',
          limitedMobility: 'Reduce range as comfortable'
        }
      }
    ],
    mobility: [
      {
        id: 4,
        name: 'Seated Spinal Twist',
        description: 'Improve spinal mobility and core engagement',
        difficulty: 'beginner',
        equipment: ['chair'],
        mobility: ['seated-friendly', 'core'],
        duration: 30,
        reps: '8-10 per side',
        sets: 2,
        instructions: [
          'Sit tall with feet flat on floor',
          'Place right hand on left knee',
          'Gently twist torso to the left',
          'Hold for 2-3 breaths',
          'Return to center and repeat other side'
        ],
        adaptations: {
          wheelchair: 'Excellent for wheelchair users',
          limitedMobility: 'Reduce twist range as needed'
        }
      }
    ],
    balance: [
      {
        id: 5,
        name: 'Seated Leg Lifts',
        description: 'Improve balance and leg strength while seated',
        difficulty: 'beginner',
        equipment: ['chair'],
        mobility: ['seated-friendly', 'lower-body'],
        duration: 35,
        reps: '10-12 per leg',
        sets: 3,
        instructions: [
          'Sit tall with back straight',
          'Slowly extend right leg straight out',
          'Hold for 2 seconds at the top',
          'Lower with control',
          'Alternate legs'
        ],
        adaptations: {
          wheelchair: 'Ideal for wheelchair exercise',
          limitedMobility: 'Reduce lift height as needed'
        }
      }
    ]
  };

  // Generate workout based on user profile
  const generateWorkout = () => {
    const availableExercises = [];
    
    // Filter exercises based on user preferences
    Object.values(exerciseDatabase).forEach(category => {
      category.forEach(exercise => {
        // Check if exercise matches user's equipment
        const equipmentMatch = exercise.equipment.every(req => 
          userProfile.availableEquipment.includes(req) || userProfile.availableEquipment.includes('none')
        );
        
        // Check if exercise matches user's mobility level
        const mobilityMatch = !userProfile.mobilityRestrictions.some(restriction => 
          exercise.mobility.includes(restriction) && restriction !== 'none'
        );
        
        // Check if exercise matches user's goals
        const goalsMatch = userProfile.goals.some(goal => 
          Object.keys(exerciseDatabase).includes(goal)
        );

        if (equipmentMatch && mobilityMatch && goalsMatch && exercise.difficulty === userProfile.fitnessLevel) {
          availableExercises.push(exercise);
        }
      });
    });

    // Select exercises for the workout
    const selectedExercises = availableExercises
      .sort(() => Math.random() - 0.5)
      .slice(0, Math.min(6, availableExercises.length));

    const totalDuration = selectedExercises.reduce((total, exercise) => 
      total + (exercise.duration * exercise.sets) + 60, 0
    );

    const workout = {
      id: Date.now(),
      name: `Custom ${userProfile.goals.join(' & ')} Workout`,
      exercises: selectedExercises,
      totalDuration: Math.ceil(totalDuration / 60),
      date: new Date().toISOString(),
      completed: false
    };

    setCurrentWorkout(workout);
    setCurrentExerciseIndex(0);
    setIsWorkoutActive(false);
    setTimer(0);
  };

  // Start workout
  const startWorkout = () => {
    setIsWorkoutActive(true);
    setCurrentExerciseIndex(0);
  };

  // Timer effect
  useEffect(() => {
    let interval;
    if (isWorkoutActive && currentWorkout) {
      interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isWorkoutActive, currentWorkout]);

  // Format time
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Complete exercise
  const completeExercise = () => {
    if (currentExerciseIndex < currentWorkout.exercises.length - 1) {
      setCurrentExerciseIndex(prev => prev + 1);
    } else {
      // Workout complete
      const completedWorkout = {
        ...currentWorkout,
        completed: true,
        actualDuration: timer
      };
      setWorkoutHistory(prev => [completedWorkout, ...prev]);
      setIsWorkoutActive(false);
    }
  };

  // Current exercise
  const currentExercise = currentWorkout?.exercises[currentExerciseIndex];

  // Profile setup component
  const ProfileSetup = () => (
    <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20">
      <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
        <User className="w-6 h-6 text-cyan-400" />
        Your Fitness Profile
      </h2>

      <div className="space-y-6">
        {/* Fitness Level */}
        <div>
          <label className="text-white font-semibold mb-3 block">Fitness Level</label>
          <div className="grid grid-cols-3 gap-3">
            {['beginner', 'intermediate', 'advanced'].map(level => (
              <button
                key={level}
                onClick={() => setUserProfile(prev => ({ ...prev, fitnessLevel: level }))}
                className={`p-4 rounded-xl border-2 transition-all duration-300 capitalize ${
                  userProfile.fitnessLevel === level
                    ? 'border-cyan-500 bg-cyan-500/20 text-cyan-400'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Fitness Goals */}
        <div>
          <label className="text-white font-semibold mb-3 block">Fitness Goals</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['strength', 'cardio', 'mobility', 'balance'].map(goal => (
              <button
                key={goal}
                onClick={() => {
                  const newGoals = userProfile.goals.includes(goal)
                    ? userProfile.goals.filter(g => g !== goal)
                    : [...userProfile.goals, goal];
                  setUserProfile(prev => ({ ...prev, goals: newGoals }));
                }}
                className={`p-4 rounded-xl border-2 transition-all duration-300 capitalize flex items-center gap-2 ${
                  userProfile.goals.includes(goal)
                    ? 'border-green-500 bg-green-500/20 text-green-400'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                {userProfile.goals.includes(goal) && <Check className="w-4 h-4" />}
                {goal}
              </button>
            ))}
          </div>
        </div>

        {/* Available Equipment */}
        <div>
          <label className="text-white font-semibold mb-3 block">Available Equipment</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['none', 'chair', 'resistance-bands', 'light-weights', 'yoga-mat', 'wall'].map(equipment => (
              <button
                key={equipment}
                onClick={() => {
                  const newEquipment = userProfile.availableEquipment.includes(equipment)
                    ? userProfile.availableEquipment.filter(e => e !== equipment)
                    : [...userProfile.availableEquipment, equipment];
                  setUserProfile(prev => ({ ...prev, availableEquipment: newEquipment }));
                }}
                className={`p-3 rounded-xl border-2 transition-all duration-300 capitalize text-sm ${
                  userProfile.availableEquipment.includes(equipment)
                    ? 'border-blue-500 bg-blue-500/20 text-blue-400'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                {equipment.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Mobility Restrictions */}
        <div>
          <label className="text-white font-semibold mb-3 block">Mobility Considerations</label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {['none', 'wheelchair', 'limited-mobility', 'seated-only', 'balance-issues', 'joint-pain'].map(restriction => (
              <button
                key={restriction}
                onClick={() => {
                  const newRestrictions = userProfile.mobilityRestrictions.includes(restriction)
                    ? userProfile.mobilityRestrictions.filter(r => r !== restriction)
                    : [...userProfile.mobilityRestrictions, restriction];
                  setUserProfile(prev => ({ ...prev, mobilityRestrictions: newRestrictions }));
                }}
                className={`p-3 rounded-xl border-2 transition-all duration-300 capitalize text-sm ${
                  userProfile.mobilityRestrictions.includes(restriction)
                    ? 'border-purple-500 bg-purple-500/20 text-purple-400'
                    : 'border-gray-600 text-gray-400 hover:border-gray-500'
                }`}
              >
                {restriction.replace('-', ' ')}
              </button>
            ))}
          </div>
        </div>

        {/* Time Available */}
        <div>
          <label className="text-white font-semibold mb-3 block">
            Time Available: {userProfile.timeAvailable} minutes
          </label>
          <input
            type="range"
            min="10"
            max="60"
            step="5"
            value={userProfile.timeAvailable}
            onChange={(e) => setUserProfile(prev => ({ ...prev, timeAvailable: parseInt(e.target.value) }))}
            className="w-full accent-cyan-500"
          />
          <div className="flex justify-between text-gray-400 text-sm mt-2">
            <span>10 min</span>
            <span>60 min</span>
          </div>
        </div>

        {/* Generate Workout Button */}
        <button
          onClick={generateWorkout}
          className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 hover:shadow-xl flex items-center justify-center gap-3"
        >
          <Sparkles className="w-5 h-5" />
          Generate Custom Workout
        </button>
      </div>
    </div>
  );

  // Workout in progress component
  const WorkoutInProgress = () => (
    <div className="space-y-6">
      {/* Workout Header */}
      <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-6 border border-cyan-500/20">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-white">{currentWorkout.name}</h2>
            <p className="text-gray-400">Exercise {currentExerciseIndex + 1} of {currentWorkout.exercises.length}</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold text-cyan-400">{formatTime(timer)}</div>
            <div className="text-gray-400 text-sm">Total Time</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-gray-700 rounded-full h-3">
          <div 
            className="h-3 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
            style={{ width: `${((currentExerciseIndex + 1) / currentWorkout.exercises.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Current Exercise */}
      {currentExercise && (
        <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">{currentExercise.name}</h3>
              <p className="text-gray-400">{currentExercise.description}</p>
            </div>
            <div className="text-right">
              <div className="text-white font-semibold text-lg">{currentExercise.reps}</div>
              <div className="text-gray-400">{currentExercise.sets} sets</div>
            </div>
          </div>

          {/* Exercise Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="bg-gray-700/30 rounded-xl p-4 text-center">
              <Clock className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
              <div className="text-white font-semibold">{currentExercise.duration}s</div>
              <div className="text-gray-400 text-sm">Duration</div>
            </div>
            <div className="bg-gray-700/30 rounded-xl p-4 text-center">
              <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
              <div className="text-white font-semibold capitalize">{currentExercise.difficulty}</div>
              <div className="text-gray-400 text-sm">Level</div>
            </div>
            <div className="bg-gray-700/30 rounded-xl p-4 text-center">
              <Dumbbell className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
              <div className="text-white font-semibold capitalize">
                {currentExercise.equipment.join(', ').replace('-', ' ')}
              </div>
              <div className="text-gray-400 text-sm">Equipment</div>
            </div>
            <div className="bg-gray-700/30 rounded-xl p-4 text-center">
              <Heart className="w-6 h-6 text-red-400 mx-auto mb-2" />
              <div className="text-white font-semibold capitalize">
                {currentExercise.mobility.join(', ').replace('-', ' ')}
              </div>
              <div className="text-gray-400 text-sm">Focus</div>
            </div>
          </div>

          {/* Instructions */}
          {showInstructions && (
            <div className="bg-gray-700/30 rounded-xl p-4 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-white font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-yellow-400" />
                  Step-by-Step Instructions
                </h4>
                <button
                  onClick={() => setShowInstructions(false)}
                  className="text-gray-400 hover:text-white transition-colors"
                >
                  <EyeOff className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-3">
                {currentExercise.instructions.map((instruction, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-cyan-500 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white text-sm font-semibold">{index + 1}</span>
                    </div>
                    <p className="text-gray-200">{instruction}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Adaptations */}
          {userProfile.mobilityRestrictions.some(r => r !== 'none') && (
            <div className="bg-purple-500/10 border border-purple-500/30 rounded-xl p-4 mb-6">
              <h4 className="text-white font-semibold mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" />
                Personalized Adaptations
              </h4>
              {userProfile.mobilityRestrictions.map(restriction => 
                currentExercise.adaptations[restriction] && (
                  <div key={restriction} className="text-purple-300 text-sm mb-2">
                    <strong className="capitalize">{restriction.replace('-', ' ')}:</strong> {currentExercise.adaptations[restriction]}
                  </div>
                )
              )}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => setIsWorkoutActive(false)}
              className="flex-1 bg-gray-700 text-white py-4 px-6 rounded-xl font-semibold hover:bg-gray-600 transition-colors flex items-center justify-center gap-2"
            >
              <Pause className="w-5 h-5" />
              Pause
            </button>
            <button
              onClick={completeExercise}
              className="flex-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 px-6 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-colors flex items-center justify-center gap-2"
            >
              <Check className="w-5 h-5" />
              {currentExerciseIndex < currentWorkout.exercises.length - 1 ? 'Next Exercise' : 'Complete Workout'}
            </button>
          </div>
        </div>
      )}
    </div>
  );

  // Workout summary component
  const WorkoutSummary = () => (
    <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-green-500/20">
      <div className="text-center mb-6">
        <Award className="w-16 h-16 text-green-400 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-2">Workout Complete!</h2>
        <p className="text-gray-400">Great job completing your workout</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-700/30 rounded-xl p-4 text-center">
          <Clock className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
          <div className="text-white font-semibold">{formatTime(timer)}</div>
          <div className="text-gray-400 text-sm">Total Time</div>
        </div>
        <div className="bg-gray-700/30 rounded-xl p-4 text-center">
          <Target className="w-6 h-6 text-green-400 mx-auto mb-2" />
          <div className="text-white font-semibold">{currentWorkout.exercises.length}</div>
          <div className="text-gray-400 text-sm">Exercises</div>
        </div>
        <div className="bg-gray-700/30 rounded-xl p-4 text-center">
          <Dumbbell className="w-6 h-6 text-yellow-400 mx-auto mb-2" />
          <div className="text-white font-semibold capitalize">{userProfile.fitnessLevel}</div>
          <div className="text-gray-400 text-sm">Level</div>
        </div>
        <div className="bg-gray-700/30 rounded-xl p-4 text-center">
          <Heart className="w-6 h-6 text-red-400 mx-auto mb-2" />
          <div className="text-white font-semibold">{userProfile.goals.length}</div>
          <div className="text-gray-400 text-sm">Goals</div>
        </div>
      </div>

      <div className="flex gap-4">
        <button
          onClick={generateWorkout}
          className="flex-1 bg-cyan-500 text-white py-3 px-6 rounded-xl font-semibold hover:bg-cyan-600 transition-colors"
        >
          New Workout
        </button>
        <button
          onClick={() => setIsWorkoutActive(false)}
          className="flex-1 bg-gray-700 text-white py-3 px-6 rounded-xl font-semibold hover:bg-gray-600 transition-colors"
        >
          Back to Profile
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900">
      <div className="container mx-auto p-4">
        
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 flex items-center justify-center gap-4">
            <Dumbbell className="w-12 h-12 md:w-16 md:h-16 text-cyan-400" />
            Accessible Fitness
            <Sparkles className="w-12 h-12 md:w-16 md:h-16 text-purple-400" />
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            Personalized workout routines for every body and ability
          </p>
        </header>

        <div className="max-w-4xl mx-auto">
          {!currentWorkout ? (
            <ProfileSetup />
          ) : isWorkoutActive ? (
            currentExerciseIndex < currentWorkout.exercises.length ? (
              <WorkoutInProgress />
            ) : (
              <WorkoutSummary />
            )
          ) : (
            <div className="space-y-6">
              {/* Workout Preview */}
              <div className="bg-gray-800/50 backdrop-blur-xl rounded-2xl p-6 border border-cyan-500/20">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-2xl font-bold text-white">{currentWorkout.name}</h2>
                    <p className="text-gray-400">{currentWorkout.totalDuration} minutes • {currentWorkout.exercises.length} exercises</p>
                  </div>
                  <button
                    onClick={startWorkout}
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-cyan-600 hover:to-blue-700 transition-colors flex items-center gap-2"
                  >
                    <Play className="w-5 h-5" />
                    Start Workout
                  </button>
                </div>

                <div className="space-y-4">
                  {currentWorkout.exercises.map((exercise, index) => (
                    <div key={exercise.id} className="flex items-center gap-4 p-4 rounded-xl bg-gray-700/30">
                      <div className="w-12 h-12 bg-cyan-500/20 rounded-xl flex items-center justify-center">
                        <span className="text-cyan-400 font-semibold">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold">{exercise.name}</h3>
                        <p className="text-gray-400 text-sm">{exercise.reps} • {exercise.sets} sets</p>
                      </div>
                      <div className="text-right">
                        <div className="text-white font-semibold">{exercise.duration}s</div>
                        <div className="text-gray-400 text-sm capitalize">{exercise.difficulty}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={generateWorkout}
                className="w-full bg-gray-800/50 text-gray-400 py-4 px-6 rounded-xl border border-gray-700/50 hover:border-cyan-500/30 hover:text-cyan-400 transition-all duration-300"
              >
                Generate New Workout
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <footer className="text-center mt-8">
          <p className="text-gray-500 text-sm">
            Accessible Fitness • Personalized Workouts • Adaptive Exercises • Inclusive Design
          </p>
        </footer>
      </div>
    </div>
  );
};

export default App;
