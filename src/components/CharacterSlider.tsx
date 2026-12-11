import {useState} from 'react';

function CharacterSlider() {
    const [activeImg, setActiveImg] = useState('1');
    const images = ['1', '2', '3', '4', '5'];

    return (
        <div id='character-wrapper'>
            {/* サムネイル */}
            <div id='chara-thumb'>
                {images.map((num) => (
                    <img
                        key={num}
                        style={{margin: 20}}
                        className='thumb-img'
                        data-img={num}
                        src={`/assets/img/character/thumb${num}.jpg`}
                        alt=""
                        onClick={() => setActiveImg(num)}
                    />
                ))}
            </div>

            {/* メイン画像 */}
            <ul id='chara-slide'>
                {images.map((num) => (
                    <li
                        key={num}
                        className={activeImg === num ? 'active' : ''}
                    >
                    <img
                        className='chara-img'
                        data-img={num}
                        src={`/assets/img/titlelogo/main${num}.jpg`}
                        alt=""
                    />
                    </li>
                ))}
            </ul>
            <img id='inTheSea2' src='/assets/img/titlelogo/inthesea2.png'/>
        </div>
    );
}


export default CharacterSlider;