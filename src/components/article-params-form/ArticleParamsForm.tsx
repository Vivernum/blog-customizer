import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import React, { useEffect, useRef, useState } from 'react';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';
import { Text } from 'src/ui/text';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import { backgroundColors, contentWidthArr, fontColors, fontFamilyOptions, fontSizeOptions, OptionType } from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';
import { defaultStates, FormProps, StateOptions } from 'src/index';

import stylesButton from 'src/ui/arrow-button/ArrowButton.module.scss';
import stylesOption from 'src/ui/select/Select.module.scss';

export const ArticleParamsForm = (props: FormProps) => {
	// Состояние открытия/закрытия формы
	const [isOpen, setIsOpen] = useState<boolean>(false);

	// Ссылка на форму (за исключением стрелки, потому что я так и не смог получить ссылку на весь контейнер)
	const formRef = useRef<HTMLElement | null>(null);

	// Здесь реализован механизм закрытия формы при клике за ее пределами
	useEffect(() => {
		const hadnleClick = (e: MouseEvent) => {
			const target = e.target as HTMLElement;
			// Если нажимаем на контейнер стрелки (stylesButton.container) или на img стрелки (stylesButton.arrow),
			// то открываем/закрываем форму
			// Пришлось сделать так, потому что, видимо, слушатель всей страница как-то перекрывает слушатель в пропсах ArrowButton
			// и он не срабатывает
			if (target.classList.contains(stylesButton.container) || target.classList.contains(stylesButton.arrow)) {
				() => setIsOpen(!isOpen);
				return;
			};
			// Если контейнер aside и его узлы не были нажаты, а так же не был нажат option, то закрываем форму
			// Второе условие пришлось добавить, потому что, видимо, из-за вложенности или особенностей рендера,
			// при нажатии на какую-либо опцию, форма закрывалась
			if (!formRef.current?.contains(e.target as Node) && !target.classList.contains(stylesOption.option)) setIsOpen(false);
		};

		document.addEventListener('click', hadnleClick);

		return () => document.removeEventListener('click', hadnleClick);
	}, []);

	// Состояния формы для отображения на экране
	const [state, setState] = useState<StateOptions>(defaultStates);

	// Функция для обновления нужных стейтов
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
					<Text
						as='h2'
						size={31}
						weight={800}
						uppercase={true}
					>Задайте параметры</Text>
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
