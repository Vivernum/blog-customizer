import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import { useState } from 'react';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { backgroundColors, contentWidthArr, defaultArticleState, fontColors, fontFamilyOptions, fontSizeOptions, OptionType } from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';
import { defaultStates, FormProps, StateOptions, TSubmitHandler } from 'src/index';

export const ArticleParamsForm = (props: FormProps) => {
	const [isOpen, setIsOpen] = useState<boolean>(true);

	const [state, setState] = useState<StateOptions>({
		...defaultStates,
	});

	const updateState = (name: keyof StateOptions, value: OptionType) => {
		setState({
			...state,
			[name]: value,
		});
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
			<aside className={clsx(styles.container, {[styles.container_open]: isOpen})}>
				<form className={styles.form}>
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={state.fontFamily}
						onChange={(option) => updateState('fontFamily', option)}
					/>
					<RadioGroup
						name='Размер шрифта'
						title='Размер шрифта'
						options={fontSizeOptions}
						selected={state.fontSize}
						onChange={(option) => updateState('fontSize',option)}
						/>
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={state.fontColor}
						onChange={(option) => updateState('fontColor', option)}
					/>
					<Separator/>
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={state.bgColor}
						onChange={(option) => updateState('bgColor' ,option)}
					/>
					<Select
						title='Ширина конента'
						options={contentWidthArr}
						selected={state.contentWidth}
						onChange={(option) => updateState('contentWidth' ,option)}
					/>
					<div className={styles.bottomContainer}>
						<Button
						title='Сбросить'
						htmlType='reset'
						type='clear'
						onClick={(e: React.MouseEvent) =>
							{
								e.preventDefault();
								setState(defaultStates);
								props.handler();
							}}
						/>
						<Button
							title='Применить'
							htmlType='submit'
							type='apply'
							onClick={(e: React.MouseEvent) =>
							{
								e.preventDefault();
								props.handler(state);
							}}
						/>
					</div>
				</form>
			</aside>
		</>
	);
};
