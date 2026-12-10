// 입력 부품 묶음(0.2 7단계 input)의 React 쪽 모음. 부품마다 파일 하나이고, 아직 없는 부품은 null 이다
import Calendar from './Calendar.jsx';
import DateInput from './DateInput.jsx';
import DateRangeInput from './DateRangeInput.jsx';
import DateTimeInput from './DateTimeInput.jsx';
import TimeInput from './TimeInput.jsx';
import NumberInput from './NumberInput.jsx';
import OtpInput from './OtpInput.jsx';
import TagInput from './TagInput.jsx';
import Slider from './Slider.jsx';
import TextField from './TextField.jsx';
import FormLayout from './FormLayout.jsx';
import FileUpload from './FileUpload.jsx';

export const inputDemos = Object.fromEntries(Object.entries({ Calendar, DateInput, DateRangeInput, DateTimeInput, TimeInput, NumberInput, OtpInput, TagInput, Slider, TextField, FormLayout, FileUpload }).filter(([, d]) => d));
