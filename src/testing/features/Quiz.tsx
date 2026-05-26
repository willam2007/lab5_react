import { useState } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import { quiz, tQuizzes } from '../quizData';
import { RootState } from '../../store';
import Matching from './Matching';
import Sorting from './Sorting';

function countCorrect(item: tQuizzes[number], userOrder: string[]): number {
  if (item.type === 'M') {
    return item.tasks.filter((t, j) => userOrder[j] === t.answer).length;
  }
  // type 'S': правильный порядок — tasks, отсортированные по answer
  const correctOrder = [...item.tasks]
    .sort((a, b) => parseInt(a.answer) - parseInt(b.answer))
    .map((t) => t.question);
  return correctOrder.filter((q, j) => userOrder[j] === q).length;
}

function Quiz() {
  const [resetKey, setResetKey] = useState(0);
  const [results, setResults] = useState<number[] | null>(null);
  const lists = useSelector((state: RootState) => state.lists.lists);

  const handleCheck = () => {
    setResults(quiz.map((item, i) => countCorrect(item, lists[i] || [])));
  };

  const handleRestart = () => {
    setResults(null);
    setResetKey((k) => k + 1);
  };

  return (
    <Container maxWidth="md">
      {quiz.map((item, index) => (
        <Box key={`${item.id}-${resetKey}`} component="section" sx={{ m: 2, p: 2 }}>
          <Typography variant="h5" gutterBottom>
            {index + 1}. {item.title}
          </Typography>
          {item.type === 'M' ? (
            <Matching index={index} tasks={item.tasks} />
          ) : (
            <Sorting index={index} tasks={item.tasks} />
          )}
        </Box>
      ))}

      <Box sx={{ display: 'flex', justifyContent: 'space-around', mt: 2 }}>
        <Button variant="contained" onClick={handleCheck}>
          Проверить
        </Button>
        <Button variant="contained" onClick={handleRestart}>
          Начать снова
        </Button>
      </Box>

      {results && (
        <Box sx={{ mt: 3, textAlign: 'center' }}>
          <Typography variant="h6">Результаты теста</Typography>
          {results.map((correct, i) => (
            <Typography key={i} variant="body1">
              Задание {i + 1}.{' '}
              {correct === quiz[i].tasks.length
                ? 'Все ответы верные.'
                : `Верных ответов: ${correct}.`}
            </Typography>
          ))}
        </Box>
      )}
    </Container>
  );
}

export default Quiz;
