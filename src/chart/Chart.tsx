import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Box from '@mui/material/Box';
import FormControl from '@mui/material/FormControl';
import InputLabel from '@mui/material/InputLabel';
import Select, { SelectChangeEvent } from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import GroupGrid from './components/GroupGrid';
import GroupChart from './components/GroupChart';
import { countries, years, types } from './groupdata';

type tSelect = 'Страна' | 'Год' | 'Тип';

function Chart() {
  const [group, setGroup] = React.useState<tSelect>('Страна');
  const [groupData, setGroupData] = React.useState(countries);

  const handleChange = (event: SelectChangeEvent) => {
    const value = event.target.value as tSelect;
    setGroup(value);
    setGroupData(value === 'Страна' ? countries : value === 'Год' ? years : types);
  };

  return (
    <div>
      <Navbar active="3" />
      <Box sx={{ width: '200px', m: 'auto', mt: 2 }}>
        <FormControl fullWidth>
          <InputLabel>Группировать по</InputLabel>
          <Select id="select-group" value={group} label="Группировать по" onChange={handleChange}>
            <MenuItem value="Страна">Стране</MenuItem>
            <MenuItem value="Год">Году</MenuItem>
            <MenuItem value="Тип">Типу</MenuItem>
          </Select>
        </FormControl>
      </Box>
      <GroupChart data={groupData} />
      <GroupGrid data={groupData} />
      <Footer />
    </div>
  );
}

export default Chart;
