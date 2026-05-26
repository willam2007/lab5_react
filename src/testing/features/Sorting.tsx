import { useEffect, useMemo } from 'react';
import { Grid } from '@mui/material';
import { useDispatch } from 'react-redux';
import { tTasks } from '../quizData';
import { addList } from './quizSlice';
import SortableList from './SortableList';

interface ComponentProps {
  index: number;
  tasks: tTasks;
}

function Sorting({ index, tasks }: ComponentProps) {
  const dispatch = useDispatch();
  const answers = useMemo(
    () => [...tasks.map((t) => t.question)].sort(() => Math.random() - 0.5),
    [tasks]
  );

  useEffect(() => {
    dispatch(addList({ index, items: answers }));
  }, [dispatch, index, answers]);

  return (
    <Grid container sx={{ justifyContent: 'center' }}>
      <Grid size={{ xs: 12, md: 8 }}>
        <SortableList index={index} answers={answers} />
      </Grid>
    </Grid>
  );
}

export default Sorting;
