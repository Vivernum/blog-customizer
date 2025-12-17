import { ArrowButton } from 'src/ui/arrow-button';
import { Button } from 'src/ui/button';
import React, { useEffect, useRef, useState } from 'react';

import styles from './ArticleParamsForm.module.scss';
import clsx from 'clsx';
import { Text } from 'src/ui/text';
import { RadioGroup } from 'src/ui/radio-group';
import { Select } from 'src/ui/select';
import {
	backgroundColors,
	contentWidthArr,
	fontColors,
	fontFamilyOptions,
	fontSizeOptions,
} from 'src/constants/articleProps';
import { Separator } from 'src/ui/separator';
import { defaultStates, FormProps } from 'src/App';

import stylesButton from 'src/ui/arrow-button/ArrowButton.module.scss';
import stylesOption from 'src/ui/select/Select.module.scss';

type ArticleProps = {
	currentArticleState: FormProps;
	setCurrentArticleState: React.Dispatch<React.SetStateAction<FormProps>>;
};

export const ArticleParamsForm = (props: ArticleProps) => {
	// Состояние открытия/закрытия формы
	const [formVisability, setFormVisability] = useState<boolean>(false);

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
			if (
				target.classList.contains(stylesButton.container) ||
				target.classList.contains(stylesButton.arrow)
			) {
				() => setFormVisability(!formVisability);
				return;
			}
			// Если контейнер aside и его узлы не были нажаты, а так же не был нажат option, то закрываем форму
			// Второе условие пришлось добавить, потому что, видимо, из-за вложенности или особенностей рендера,
			// при нажатии на какую-либо опцию, форма закрывалась
			if (
				!formRef.current?.contains(e.target as Node) &&
				!target.classList.contains(stylesOption.option)
			)
				setFormVisability(false);
		};

		const handleKeyDown = (e: KeyboardEvent) => {
			if (e.key === 'Escape') setFormVisability(false);
		};

		if (!formVisability) return;
		else {
			window.addEventListener('click', hadnleClick);
			window.addEventListener('keydown', handleKeyDown);
		}

		return () => {
			window.removeEventListener('click', hadnleClick);
			window.removeEventListener('keydown', handleKeyDown);
		};
	}, [formVisability]);

	// Состояния формы для отображения на экране
	const [formOptions, setFormOptions] = useState<FormProps>(defaultStates);

	const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
		e.preventDefault();
		props.setCurrentArticleState(formOptions);
	};

	const handleReset = () => {
		setFormOptions(defaultStates);
		props.setCurrentArticleState(defaultStates);
	};

	return (
		<>
			<ArrowButton
				isOpen={formVisability}
				onClick={() => setFormVisability(!formVisability)}
			/>
			<aside
				ref={formRef}
				className={clsx(styles.container, {
					[styles.container_open]: formVisability,
				})}>
				<form
					className={styles.form}
					onSubmit={handleSubmit}
					onReset={handleReset}>
					<Text as='h2' size={31} weight={800} uppercase={true}>
						Задайте параметры
					</Text>
					<Select
						title='Шрифт'
						options={fontFamilyOptions}
						selected={formOptions.fontFamily}
						onChange={(option) =>
							setFormOptions({ ...formOptions, fontFamily: option })
						}
					/>
					<RadioGroup
						name='Размер шрифта'
						title='Размер шрифта'
						options={fontSizeOptions}
						selected={formOptions.fontSize}
						onChange={(option) =>
							setFormOptions({ ...formOptions, fontSize: option })
						}
					/>
					<Select
						title='Цвет шрифта'
						options={fontColors}
						selected={formOptions.fontColor}
						onChange={(option) =>
							setFormOptions({ ...formOptions, fontColor: option })
						}
					/>
					<Separator />
					<Select
						title='Цвет фона'
						options={backgroundColors}
						selected={formOptions.bgColor}
						onChange={(option) =>
							setFormOptions({ ...formOptions, bgColor: option })
						}
					/>
					<Select
						title='Ширина конента'
						options={contentWidthArr}
						selected={formOptions.contentWidth}
						onChange={(option) =>
							setFormOptions({ ...formOptions, contentWidth: option })
						}
					/>
					<div className={styles.bottomContainer}>
						<Button
						title='Сбросить'
						htmlType='reset'
						type='clear'
						/>
						<Button
							title='Применить'
							htmlType='submit'
							type='apply'
						/>
					</div>
				</form>
			</aside>
		</>
	);
};
