import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import React, { useEffect, useRef, useState } from 'react';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { backgroundColors, contentWidthArr, fontColors, fontFamilyOptions, fontSizeOptions, OptionType } from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';
import { defaultStates, FormProps, StateOptions } from 'src/index';

import stylesButton from 'src/ui/arrow-button/ArrowButton.module.scss';
import stylesSelect from 'src/ui/select/Select.module.scss';

export const ArticleParamsForm = (props: FormProps) => {
	const [isOpen, setIsOpen] = useState<boolean>(false);
	const formRef = useRef<HTMLElement | null>(null);

	useEffect(() => {
		const hadnleClick = (e: MouseEvent) => {
			const isButton = e.target as HTMLElement;
			if (isButton.classList.contains(stylesButton.container) || isButton.classList.contains(stylesButton.arrow)) {
				() => setIsOpen(!isOpen);
				return;
			};
			if (!formRef.current?.contains(e.target as Node) && isButton.classList.contains(stylesSelect.select)) setIsOpen(false);
		};

		document.addEventListener('click', hadnleClick);

		return () => document.removeEventListener('click', hadnleClick);
	}, []);

	const [state, setState] = useState<StateOptions>(defaultStates);

	const updateState = (name: keyof StateOptions, value: OptionType) => {
		setState({
			...state,
			[name]: value,
		});
	};

	return (
		<>
			<ArrowButton isOpen={isOpen} onClick={() => setIsOpen(!isOpen)} />
			<aside ref={formRef} className={clsx(styles.container, {[styles.container_open]: isOpen})}>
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
						onChange={(option) => updateState('fontSize', option)}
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
						onChange={(option) => updateState('bgColor', option)}
					/>
					<Select
						title='Ширина конента'
						options={contentWidthArr}
						selected={state.contentWidth}
						onChange={(option) => updateState('contentWidth', option)}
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
