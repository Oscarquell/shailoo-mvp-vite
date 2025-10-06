import React from 'react';
import './authorization.module.css'
import logo from '../../assets/logo/logo_emgek.png'
import {Button, TextField} from "@mui/material";
import style from "./authorization.module.css";
import {showSuccess} from "../../utils/alert.js";


const Authorization = () => {

    const test = () => {
        showSuccess('test', 'test2');
    }

    return (
        <div className={style.authorizationContainer}>
            <div className={style.authorizationWindow}>
                <div className={style.authorizationLogo}>
                    <div className={style.authorizationInputs}>
                        <img src={logo} alt="" className={style.authorizationLogoImng}/>
                        <TextField id="outlined-basic" label="Логин" variant="outlined" />
                        <TextField id="outlined-password-input"  label="Пароль" type="password" autoComplete="current-password" />
                        <Button variant="outlined" onClick={test}>Войти</Button>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default Authorization;