import React from 'react';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import RadioGroup from '@mui/material/RadioGroup';
import Radio from '@mui/material/Radio';

export type tSeries = {
  'Максимальная высота': boolean;
  'Средняя высота': boolean;
  'Минимальная высота': boolean;
};

type CheckboxProps = {
  series: tSeries;
  setSeries: React.Dispatch<React.SetStateAction<tSeries>>;
  isBar: boolean;
  setIsBar: React.Dispatch<React.SetStateAction<boolean>>;
};

function SettingChart({ series, setSeries, isBar, setIsBar }: CheckboxProps) {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSeries({ ...series, [event.target.name]: event.target.checked });
  };

  const handleRadio = (event: React.ChangeEvent<HTMLInputElement>) => {
    setIsBar(event.target.value === 'bar');
  };

  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 2,
        m: '20px 0',
      }}
    >
      <FormControl>
        <FormLabel id="label-radio-group">Тип диаграммы:</FormLabel>
        <RadioGroup name="group-radio" value={isBar ? 'bar' : 'dot'} onChange={handleRadio}>
          <FormControlLabel value="bar" control={<Radio />} label="Гистограмма" />
          <FormControlLabel value="dot" control={<Radio />} label="Линейная" />
        </RadioGroup>
      </FormControl>

      <Divider orientation="vertical" flexItem />

      <FormControl>
        <FormLabel id="label-checkbox-group">На диаграмме показать:</FormLabel>
        <FormControlLabel
          control={
            <Checkbox
              checked={series['Максимальная высота']}
              onChange={handleChange}
              name="Максимальная высота"
            />
          }
          label="максимальную высоту"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={series['Средняя высота']}
              onChange={handleChange}
              name="Средняя высота"
            />
          }
          label="среднюю высоту"
        />
        <FormControlLabel
          control={
            <Checkbox
              checked={series['Минимальная высота']}
              onChange={handleChange}
              name="Минимальная высота"
            />
          }
          label="минимальную высоту"
        />
      </FormControl>
    </Box>
  );
}

export default SettingChart;
